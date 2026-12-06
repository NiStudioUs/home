import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import 'package:provider/provider.dart';

import '../../models/data_model.dart';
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
    // Follows the address, so it shows on an app's page and its legal pages.
    final provider = GoRouter.of(context).routeInformationProvider;
    return ListenableBuilder(
      listenable: provider,
      builder: (context, _) => _switch(context, provider.value.uri),
    );
  }

  Widget _switch(BuildContext context, Uri uri) {
    final parts = uri.pathSegments;
    final apps = Provider.of<DataModel>(context, listen: false).apps;
    final app = parts.length >= 2 && parts[0] == 'apps'
        ? apps.where((a) => a.id == parts[1]).firstOrNull
        : null;
    final others = languages ?? app?.languages ?? const <String>[];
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
