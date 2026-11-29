import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;
import 'package:webview_flutter/webview_flutter.dart';

void main() => runApp(const KactaKalkarApp());

class KactaKalkarApp extends StatefulWidget {
  const KactaKalkarApp({super.key});
  @override
  State<KactaKalkarApp> createState() => _KactaKalkarAppState();
}

class _KactaKalkarAppState extends State<KactaKalkarApp> {
  late final WebViewController controller;
  int section = 0;

  @override
  void initState() {
    super.initState();
    controller = WebViewController()
      ..setJavaScriptMode(JavaScriptMode.unrestricted)
      ..addJavaScriptChannel(
        'KactaKalkarNative',
        onMessageReceived: _nativeRequest,
      )
      ..setNavigationDelegate(
        NavigationDelegate(onPageFinished: (_) => _installBridge()),
      )
      ..loadRequest(
        Uri.parse('https://kactakalkar.fth25.workers.dev/?native=1'),
      );
  }

  Future<void> _installBridge() => controller.runJavaScript('''
    (() => {
      document.documentElement.classList.add('native-app');
      window.__kactaNativeApp = true;
      // Web'de kilitli görünen iki kart, APK içinde site ekranına geçiş yapar.
      document.querySelectorAll('.menu-card[data-git="arsiv"], .menu-card[data-git="populer"]').forEach(card => {
        card.classList.remove('kilitli');
        card.removeAttribute('aria-disabled');
        card.addEventListener('click', event => {
          event.preventDefault();
          event.stopImmediatePropagation();
          window.bolumGoster(card.dataset.git);
        }, true);
      });
      if (window.__kactaNativeFetch) return;
      window.__kactaNativeFetch = true;
      const oldFetch = window.fetch.bind(window);
      window.fetch = (input, init) => { const url = typeof input === 'string' ? input : input.url;
        const m = url.match(/\\/api\\/(populer|arsiv)\\/(\\d{8})(?:\\?([^#]*))?/);
        if (!m) return oldFetch(input, init);
        return new Promise(resolve => { const callback = 'native_' + Date.now() + Math.random().toString(36);
          window[callback] = raw => { delete window[callback]; resolve(new Response(raw, {status: 200, headers: {'Content-Type':'application/json'}})); };
          KactaKalkarNative.postMessage(JSON.stringify({type:m[1], date:m[2], query:m[3] || '', callback:callback}));
        });
      };
    })();
  ''');

  Future<void> _nativeRequest(JavaScriptMessage message) async {
    final request = jsonDecode(message.message) as Map<String, dynamic>;
    if (request['type'] == 'openNative') {
      setState(() => section = request['section'] == 'populer' ? 1 : 2);
      return;
    }
    try {
      final data = request['type'] == 'populer' || request['type'] == 'popular'
          ? await Ibb360.queryPopular(
              '${request['date']}',
              '${request['query']}',
            )
          : await Ibb360.queryArchive(
              '${request['date']}',
              '${request['query']}',
            );
      await controller.runJavaScript(
        'window[${jsonEncode(request['callback'])}](${jsonEncode(jsonEncode(data))})',
      );
    } catch (e) {
      final data = jsonEncode({'error': e.toString()});
      await controller.runJavaScript(
        'window[${jsonEncode(request['callback'])}](${jsonEncode(data)})',
      );
    }
  }

  @override
  Widget build(BuildContext context) => MaterialApp(
    debugShowCheckedModeBanner: false,
    theme: ThemeData.dark(useMaterial3: true),
    home: Scaffold(
      body: SafeArea(
        child: section == 0
            ? WebViewWidget(controller: controller)
            : NativeSection(popular: section == 1),
      ),
    ),
  );
}

class NativeSection extends StatefulWidget {
  final bool popular;
  const NativeSection({super.key, required this.popular});
  @override
  State<NativeSection> createState() => _NativeSectionState();
}

class _NativeSectionState extends State<NativeSection> {
  late Future<Map<String, dynamic>> data;
  DateTime date = DateTime.now().subtract(const Duration(days: 1));
  String get ymd =>
      '${date.year.toString().padLeft(4, '0')}${date.month.toString().padLeft(2, '0')}${date.day.toString().padLeft(2, '0')}';
  @override
  void initState() {
    super.initState();
    data = _load();
  }

  Future<Map<String, dynamic>> _load() => widget.popular
      ? Ibb360.queryPopular(ymd, 'limit=100')
      : Ibb360.queryArchive(ymd, '');

  String get dateLabel =>
      '${date.day.toString().padLeft(2, '0')}.${date.month.toString().padLeft(2, '0')}.${date.year}';

  Future<void> _selectDate() async {
    final picked = await showDatePicker(
      context: context,
      initialDate: date,
      firstDate: DateTime(2020),
      lastDate: DateTime.now(),
      helpText: widget.popular
          ? 'Popüler hatlar tarihi'
          : 'Geçmiş sefer tarihi',
      cancelText: 'Vazgeç',
      confirmText: 'Getir',
    );
    if (picked != null && mounted) {
      setState(() {
        date = picked;
        data = _load();
      });
    }
  }

  @override
  Widget build(BuildContext context) => Container(
    color: const Color(0xff0c121e),
    child: RefreshIndicator(
      onRefresh: () async => setState(() => data = _load()),
      child: FutureBuilder<Map<String, dynamic>>(
        future: data,
        builder: (context, snap) {
          if (snap.connectionState != ConnectionState.done) {
            return const Center(child: CircularProgressIndicator());
          }
          if (snap.hasError) {
            return Center(
              child: Text(
                'Veri alınamadı\n${snap.error}',
                textAlign: TextAlign.center,
              ),
            );
          }
          final value = snap.data ?? <String, dynamic>{};
          if (value['error'] != null) {
            return _DataMessage('Veri alınamadı\n${value['error']}');
          }
          final rawRows = widget.popular ? value['hatlar'] : value['kayitlar'];
          final rows = rawRows is List ? rawRows : const <dynamic>[];
          return ListView.builder(
            padding: const EdgeInsets.fromLTRB(16, 20, 16, 24),
            itemCount: rows.length + 2,
            itemBuilder: (context, index) {
              if (index == 0) return const AppLogo();
              if (index == 1) {
                return Padding(
                  padding: const EdgeInsets.symmetric(vertical: 14),
                  child: Row(
                    children: [
                      Expanded(
                        child: Text(
                          widget.popular ? 'Popüler Hatlar' : 'Geçmiş Seferler',
                          style: Theme.of(context).textTheme.headlineSmall,
                        ),
                      ),
                      OutlinedButton.icon(
                        onPressed: _selectDate,
                        icon: const Icon(Icons.calendar_month, size: 18),
                        label: Text(dateLabel),
                        style: OutlinedButton.styleFrom(
                          foregroundColor: const Color(0xff9ec7ff),
                          side: const BorderSide(color: Color(0xff3b73b9)),
                          padding: const EdgeInsets.symmetric(
                            horizontal: 10,
                            vertical: 9,
                          ),
                        ),
                      ),
                    ],
                  ),
                );
              }
              final row = rows[index - 2] as Map;
              return Card(
                color: const Color(0xff172235),
                child: ListTile(
                  leading: CircleAvatar(
                    backgroundColor: const Color(0xff26c6a5),
                    child: Text(
                      widget.popular ? '${row['sira']}' : '${index - 1}',
                    ),
                  ),
                  title: Text(
                    widget.popular
                        ? '${row['hat']}'
                        : '${row['SHATKODU'] ?? ''}  ·  ${row['SKAPINUMARA'] ?? ''}',
                  ),
                  subtitle: Text(
                    widget.popular
                        ? '${row['yolculuk']} yolculuk  ·  %${row['pay']}'
                        : '${row['SGUZERGAHKODU'] ?? ''}\n${row['DTBASLAMAZAMANI'] ?? ''}  ·  Durum: ${row['SGOREVDURUM'] ?? ''}',
                  ),
                ),
              );
            },
          );
        },
      ),
    ),
  );
}

class _DataMessage extends StatelessWidget {
  final String message;
  const _DataMessage(this.message);

  @override
  Widget build(BuildContext context) => Center(
    child: Padding(
      padding: const EdgeInsets.all(24),
      child: Text(message, textAlign: TextAlign.center),
    ),
  );
}

class AppLogo extends StatelessWidget {
  const AppLogo({super.key});
  @override
  Widget build(BuildContext context) => Row(
    children: [
      Container(
        width: 52,
        height: 52,
        decoration: BoxDecoration(
          gradient: const LinearGradient(
            colors: [Color(0xff26c6a5), Color(0xff3678ff)],
          ),
          borderRadius: BorderRadius.circular(16),
        ),
        child: const Icon(
          Icons.directions_bus_filled,
          color: Colors.white,
          size: 30,
        ),
      ),
      const SizedBox(width: 12),
      const Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            'KaçtaKalkar',
            style: TextStyle(fontSize: 23, fontWeight: FontWeight.bold),
          ),
          Text(
            'İstanbul ulaşım asistanı',
            style: TextStyle(color: Color(0xff9eacc2)),
          ),
        ],
      ),
    ],
  );
}

class Ibb360 {
  static const endpoint = 'https://api.ibb.gov.tr/iett/ibb/ibb360.asmx';
  static const ns = 'http://tempuri.org/';

  static Future<List<Map<String, dynamic>>> _query(
    String method,
    String date,
  ) async {
    final body =
        '''<?xml version="1.0" encoding="utf-8"?><soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/"><soap:Header><AuthHeader xmlns="$ns" /></soap:Header><soap:Body><$method xmlns="$ns"><Tarih>$date</Tarih></$method></soap:Body></soap:Envelope>''';
    final response = await http
        .post(
          Uri.parse(endpoint),
          headers: {
            'Content-Type': 'text/xml; charset=utf-8',
            'SOAPAction': '"$ns$method"',
            'User-Agent': 'KactaKalkar-Flutter/1.0',
          },
          body: body,
        )
        .timeout(const Duration(seconds: 120));
    if (response.statusCode < 200 || response.statusCode >= 300) {
      throw Exception('İBB360 HTTP ${response.statusCode}');
    }
    final match = RegExp(
      '<(?:\\w+:)?${method}Result[^>]*>([\\s\\S]*?)</(?:\\w+:)?${method}Result>',
      caseSensitive: false,
    ).firstMatch(response.body);
    if (match == null) throw Exception('İBB360 yanıtında veri yok');
    final value = match
        .group(1)!
        .replaceAll('&quot;', '"')
        .replaceAll('&lt;', '<')
        .replaceAll('&gt;', '>')
        .replaceAll('&amp;', '&');
    return (jsonDecode(value) as List).cast<Map<String, dynamic>>();
  }

  static Future<Map<String, dynamic>> queryPopular(
    String date,
    String query,
  ) async {
    final rows = await _query(
      'GetIettYolculukHat_json',
      '${date.substring(0, 4)}-${date.substring(4, 6)}-${date.substring(6, 8)}',
    );
    final counts = <String, int>{};
    for (final row in rows) {
      final line = '${row['Hat'] ?? row['HATKODU'] ?? row['SHATKODU'] ?? ''}'
          .trim();
      final count =
          int.tryParse('${row['Yolculuk'] ?? row['YOLCU'] ?? 0}') ?? 0;
      if (line.isNotEmpty) counts[line] = (counts[line] ?? 0) + count;
    }
    final total = counts.values.fold<int>(0, (a, b) => a + b);
    var limit =
        int.tryParse(
          RegExp(r'(?:^|&)limit=(\d+)').firstMatch(query)?.group(1) ?? '30',
        ) ??
        30;
    limit = limit.clamp(1, 100);
    final entries = counts.entries.toList()
      ..sort((a, b) => b.value.compareTo(a.value));
    final lines = entries
        .take(limit)
        .toList()
        .asMap()
        .entries
        .map(
          (e) => {
            'sira': e.key + 1,
            'hat': e.value.key,
            'yolculuk': e.value.value,
            'pay': total == 0
                ? '0'
                : (e.value.value * 100 / total).toStringAsFixed(2),
          },
        )
        .toList();
    return {
      'tarih': date,
      'toplamYolculuk': total,
      'hatSayisi': counts.length,
      'hatlar': lines,
    };
  }

  static Future<Map<String, dynamic>> queryArchive(
    String date,
    String query,
  ) async {
    final rows = await _query('GetIettArsivGorev_json', date);
    final route = Uri.splitQueryString(query)['hat']?.toUpperCase() ?? '';
    final vehicle = Uri.splitQueryString(query)['arac']?.toUpperCase() ?? '';
    final filtered = rows
        .where(
          (r) =>
              (route.isEmpty ||
                  '${r['SHATKODU'] ?? ''}'.trim().toUpperCase() == route) &&
              (vehicle.isEmpty ||
                  '${r['SKAPINUMARA'] ?? ''}'.trim().toUpperCase() == vehicle),
        )
        .toList();
    final status = <String, int>{};
    final lines = <String, int>{};
    for (final r in filtered) {
      final s = '${r['SGOREVDURUM'] ?? '?'}';
      final h = '${r['SHATKODU'] ?? ''}'.trim();
      status[s] = (status[s] ?? 0) + 1;
      if (h.isNotEmpty) lines[h] = (lines[h] ?? 0) + 1;
    }
    return {
      'tarih': date,
      'hat': route.isEmpty ? null : route,
      'arac': vehicle.isEmpty ? null : vehicle,
      'toplam': filtered.length,
      'durumlar': status,
      'hatlar': lines,
      'kayitlar': filtered,
    };
  }
}
