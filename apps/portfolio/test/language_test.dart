import 'package:flutter_test/flutter_test.dart';
import 'package:nistudious_website/models/data_model.dart';

Map<String, dynamic> _app() => {
  'id': 'x',
  'name': 'X',
  'shortDescription': 'short',
  'fullDescription': 'full',
  'iconUrl': '',
  'links': [],
  'features': [
    {
      'title': 'Wallets',
      'sections': [
        {'title': 'Cash', 'content': 'Cash wallet'},
      ],
    },
  ],
  'translations': {
    'ta': {
      'fullDescription': 'முழு',
      'features': [
        {
          'title': 'பணப்பைகள்',
          'sections': [
            {'title': 'பணம்', 'content': 'பணப்பை'},
          ],
        },
      ],
    },
  },
};

void main() {
  final app = AppModel.fromJson(_app());

  test('English is the default and is untouched', () {
    expect(app.localized('en'), same(app));
    expect(app.localized('fr'), same(app));
    expect(app.fullDescription, 'full');
  });

  test('a translation is laid over the English entry', () {
    final ta = app.localized('ta');
    expect(ta.fullDescription, 'முழு');
    expect(ta.shortDescription, 'short'); // left out, stays English
    expect(ta.features.single.title, 'பணப்பைகள்');
  });

  test('links keep using the English title', () {
    expect(app.localized('ta').features.single.anchor, 'Wallets');
    expect(app.languages, ['ta']);
  });
}
