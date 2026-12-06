import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../../services/current_app_service.dart';
import '../../services/language_service.dart';
import '../design_tokens.dart';

/// Lets a visitor pick English or another language the shown app has text in.
/// Draws nothing when the app has only English. English is always the default.
class LanguageSwitch extends StatelessWidget {
  const LanguageSwitch({super.key, this.languages});

  /// Overrides the languages of the app being shown.
  final List<String>? languages;

  @override
  Widget build(BuildContext context) {
    final others =
        languages ??
        Provider.of<CurrentAppService>(context).currentApp?.languages ??
        const <String>[];
    if (others.isEmpty) return const SizedBox.shrink();
    final service = Provider.of<LanguageService>(context);
    final tokens = NiTokens.of(context);
    return Padding(
      padding: const EdgeInsets.only(right: 8),
      child: PopupMenuButton<String>(
        tooltip: 'Language',
        onSelected: service.set,
        itemBuilder: (_) => [
          for (final code in ['en', ...others])
            CheckedPopupMenuItem<String>(
              value: code,
              checked: service.code == code,
              child: Text(LanguageService.names[code] ?? code),
            ),
        ],
        child: Container(
          width: 40,
          height: 40,
          decoration: BoxDecoration(
            color: tokens.surface,
            shape: BoxShape.circle,
            border: Border.all(color: tokens.border, width: 1),
          ),
          child: Icon(Icons.translate, size: 19, color: tokens.text),
        ),
      ),
    );
  }
}
