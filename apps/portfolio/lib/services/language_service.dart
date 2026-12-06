import 'package:flutter/material.dart';
import 'package:web/web.dart' as web;

/// The language the site shows apps in. English unless a visitor picks another
/// and the app has text for it.
class LanguageService extends ChangeNotifier {
  LanguageService() {
    try {
      _code = web.window.localStorage.getItem('ni_studio_lang') ?? 'en';
    } catch (_) {
      _code = 'en';
    }
  }

  String _code = 'en';
  String get code => _code;

  /// How each language names itself.
  static const names = {'en': 'English', 'ta': 'தமிழ்'};

  void set(String code) {
    if (code == _code) return;
    _code = code;
    try {
      web.window.localStorage.setItem('ni_studio_lang', code);
    } catch (_) {}
    notifyListeners();
  }
}
