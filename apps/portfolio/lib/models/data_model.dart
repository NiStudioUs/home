class DataModel {
  final Developer developer;
  final List<AppModel> apps;
  final List<LearningProjectModel> learningProjects;
  final List<SocialLink> socialLinks;
  final List<FlutterAppModel> flutterApps;

  DataModel({
    required this.developer,
    required this.apps,
    required this.learningProjects,
    required this.socialLinks,
    this.flutterApps = const [],
  });

  factory DataModel.fromJson(Map<String, dynamic> json) {
    return DataModel(
      developer: Developer.fromJson(json['developer']),
      socialLinks:
          (json['socialLinks'] as List<dynamic>?)
              ?.map((e) => SocialLink.fromJson(e))
              .toList() ??
          [],
      apps: (json['apps'] as List).map((e) => AppModel.fromJson(e)).toList(),
      learningProjects: (json['learningProjects'] as List? ?? []).map((e) => LearningProjectModel.fromJson(e)).toList(),
      flutterApps: (json['flutterApps'] as List? ?? []).map((e) => FlutterAppModel.fromJson(e)).toList(),
    );
  }
}

class FlutterAppModel {
  final String id;
  final String name;
  final String description;
  final String path;
  final String iconUrl;
  final List<String> tags;
  final String status; // 'live' | 'coming-soon'
  final String version;
  final String repoUrl;

  FlutterAppModel({
    required this.id,
    required this.name,
    required this.description,
    required this.path,
    required this.iconUrl,
    required this.tags,
    this.status = 'live',
    this.version = '',
    this.repoUrl = '',
  });

  factory FlutterAppModel.fromJson(Map<String, dynamic> json) {
    return FlutterAppModel(
      id: json['id'] as String? ?? '',
      name: json['name'] as String? ?? '',
      description: json['description'] as String? ?? '',
      path: json['path'] as String? ?? '',
      iconUrl: json['iconUrl'] as String? ?? '',
      tags: (json['tags'] as List? ?? []).map((e) => e.toString()).toList(),
      status: json['status'] as String? ?? 'live',
      version: json['version'] as String? ?? '',
      repoUrl: json['repoUrl'] as String? ?? '',
    );
  }
}

class LearningProjectModel {
  final String id;
  final String title;
  final String description;
  final List<String> tags;
  final String path;
  final String? imageUrl;

  LearningProjectModel({
    required this.id,
    required this.title,
    required this.description,
    required this.tags,
    required this.path,
    this.imageUrl,
  });

  factory LearningProjectModel.fromJson(Map<String, dynamic> json) {
    return LearningProjectModel(
      id: json['id'] as String? ?? '',
      title: json['title'] as String? ?? '',
      description: json['description'] as String? ?? '',
      tags: (json['tags'] as List? ?? []).map((e) => e.toString()).toList(),
      path: json['path'] as String? ?? '',
      imageUrl: json['imageUrl'] as String?,
    );
  }
}

class Developer {
  final String name;
  final String shortName;
  final String bio;
  final String role;
  final String avatarUrl;
  final String email;
  final String bannerUrl;
  final FeatureImage badge;

  Developer({
    required this.name,
    required this.shortName,
    required this.bio,
    required this.role,
    required this.avatarUrl,
    required this.email,
    required this.bannerUrl,
    required this.badge,
  });

  factory Developer.fromJson(Map<String, dynamic> json) {
    return Developer(
      name: json['name'] as String,
      shortName: json['shortName'] as String? ?? '',
      bio: json['bio'] as String,
      role: json['role'] as String,
      avatarUrl: json['avatarUrl'] as String,
      email: json['email'] as String,
      bannerUrl: json['bannerUrl'] as String? ?? '',
      badge: json['badge'] != null
          ? FeatureImage.fromJson(json['badge'])
          : FeatureImage(url: '', caption: ''),
    );
  }
}

class SocialLink {
  final String platform;
  final String url;
  final String icon;

  SocialLink({required this.platform, required this.url, required this.icon});

  factory SocialLink.fromJson(Map<String, dynamic> json) {
    return SocialLink(
      platform: json['platform'] as String,
      url: json['url'] as String,
      icon: json['icon'] as String,
    );
  }
}

class AppModel {
  final String id;
  final String name;
  final String shortDescription;
  final String fullDescription;
  final String iconUrl;
  final List<String> tags;
  final List<AppFeature> features;
  final List<AppFeature> technicalDetails;
  final List<FeatureImage> screenshots;
  final List<AppLink> links;
  final AppPolicy privacyPolicy;
  final AppPolicy termsAndConditions;
  final List<FeatureImage> descriptionImages;
  final String status;
  final String statusColor;
  final String demoUrl;
  final List<MilestoneModel> milestones;

  /// The entry as it was read, kept so a translation can be laid over it.
  final Map<String, dynamic> raw;

  /// Language codes this app has text for besides English.
  List<String> get languages {
    final t = raw['translations'];
    return t is Map ? t.keys.map((k) => k.toString()).toList() : const [];
  }

  /// The app with its text in [code]. English, or a language the app has no
  /// text for, gives the app as it is. Anything a translation leaves out stays
  /// in English.
  AppModel localized(String code) {
    final t = raw['translations'];
    final over = t is Map ? t[code] : null;
    if (code == 'en' || over is! Map) return this;
    final app = AppModel.fromJson({...raw, ...Map<String, dynamic>.from(over)});
    // Links and scroll targets keep using the English title, so they work in
    // every language.
    final original = AppModel.fromJson(raw);
    void anchor(List<AppFeature> to, List<AppFeature> from) {
      if (to.length != from.length) return;
      for (var i = 0; i < to.length; i++) {
        to[i].anchor = from[i].title;
      }
    }

    anchor(app.features, original.features);
    return app;
  }

  String get shortName {
    switch (id) {
      case 'iky':
        return 'IKY';
      case 'scribble-notes':
        return 'Scribble Notes';
      case 'sms-stack':
        return 'SMS Stack';
      case 'alarm-clock':
        return 'Alarm Clock';
      case 'edgewise':
        return 'Edgewise';
      default:
        return name.contains('—')
            ? name.split('—').first.trim()
            : (name.contains(':') ? name.split(':').first.trim() : name);
    }
  }

  DateTime? get liveDate {
    for (final m in milestones) {
      final t = m.title.toLowerCase();
      if (t.contains('live') || t.contains('published on google play') || t.contains('live on play store')) {
        return m.parsedDate;
      }
    }
    return null;
  }

  bool get isLive {
    return status.toLowerCase().contains('live') || liveDate != null;
  }

  DateTime? get firstReleaseDate {
    return liveDate;
  }

  String? get firstReleaseFormatted {
    final d = firstReleaseDate;
    if (d == null || d.year <= 1970) return null;
    const months = [
      'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
      'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
    ];
    return '${months[d.month - 1]} ${d.day}, ${d.year}';
  }

  AppModel({
    required this.id,
    required this.name,
    required this.shortDescription,
    required this.fullDescription,
    required this.iconUrl,
    required this.tags,
    required this.features,
    required this.technicalDetails,
    required this.screenshots,
    required this.links,
    required this.privacyPolicy,
    required this.termsAndConditions,
    this.descriptionImages = const [],
    this.status = '',
    this.statusColor = '',
    this.demoUrl = '',
    this.milestones = const [],
    this.raw = const {},
  });

  factory AppModel.fromJson(Map<String, dynamic> json) {
    return AppModel(
      raw: json,
      id: json['id'] as String,
      name: json['name'] as String,
      shortDescription: json['shortDescription'] as String,
      fullDescription: json['fullDescription'] as String,
      iconUrl: json['iconUrl'] as String,
      tags: (json['tags'] as List? ?? []).map((e) => e as String).toList(),
      features: (json['features'] as List)
          .map((e) => AppFeature.fromJson(e))
          .toList(),
      technicalDetails: (json['technicalDetails'] as List? ?? [])
          .map((e) => AppFeature.fromJson(e))
          .toList(),
      screenshots: (json['screenshots'] as List? ?? [])
          .map((e) => FeatureImage.fromJson(e))
          .toList(),
      links: (json['links'] as List).map((e) => AppLink.fromJson(e)).toList(),
      privacyPolicy: AppPolicy.fromJson(json['privacyPolicy'] ?? {}),
      termsAndConditions: AppPolicy.fromJson(json['termsAndConditions'] ?? {}),
      descriptionImages: (json['descriptionImages'] as List? ?? [])
          .map((e) => FeatureImage.fromJson(e))
          .toList(),
      status: json['status'] as String? ?? '',
      statusColor: json['statusColor'] as String? ?? '',
      demoUrl: json['demoUrl'] as String? ?? '',
      milestones: (json['milestones'] as List? ?? [])
          .map((e) => MilestoneModel.fromJson(e))
          .toList(),
    );
  }
}

class AppPolicy {
  final String url;
  final String? lastUpdatedUtc;
  final List<AppFeature> features;

  AppPolicy({required this.url, required this.features, this.lastUpdatedUtc});

  factory AppPolicy.fromJson(Map<String, dynamic> json) {
    return AppPolicy(
      url: json['url'] as String? ?? '',
      lastUpdatedUtc: json['lastUpdatedUtc'] as String?,
      features: (json['features'] as List? ?? [])
          .map((e) => AppFeature.fromJson(e))
          .toList(),
    );
  }
}

class AppFeature {
  final String title;
  final String subtitle;
  final String? websiteUrl;
  final bool? hide;
  final String? lastUpdatedUtc;
  final List<FeatureSection> sections;

  /// The English title when this one is a translation; used for page links.
  String? anchor;

  AppFeature({
    required this.title,
    required this.subtitle,
    required this.sections,
    this.websiteUrl,
    this.hide,
    this.lastUpdatedUtc,
  });

  factory AppFeature.fromJson(Map<String, dynamic> json) {
    return AppFeature(
      title: json['title'] as String,
      subtitle: json['subtitle'] ?? '',
      websiteUrl: json['websiteUrl'] as String?,
      hide: json['hide'] as bool?,
      lastUpdatedUtc: json['last_updated_utc'] as String?,
      sections: (json['sections'] as List)
          .map((e) => FeatureSection.fromJson(e))
          .toList(),
    );
  }
}

class FeatureSection {
  final String title;
  final String content;
  final String? websiteUrl;
  final bool? hide;
  final String? lastUpdatedUtc;
  final List<FeatureImage> images;
  final String imageRenderer; // 'default', 'carousel', 'list', 'grid'

  FeatureSection({
    required this.title,
    required this.content,
    required this.images,
    this.websiteUrl,
    this.hide,
    this.lastUpdatedUtc,
    this.imageRenderer = 'default',
  });

  factory FeatureSection.fromJson(Map<String, dynamic> json) {
    return FeatureSection(
      title: json['title'] as String,
      content: json['content'] as String,
      websiteUrl: json['websiteUrl'] as String?,
      hide: json['hide'] as bool?,
      lastUpdatedUtc: json['last_updated_utc'] as String?,
      images: (json['images'] as List? ?? [])
          .map((e) => FeatureImage.fromJson(e))
          .toList(),
      imageRenderer: json['imageRenderer'] as String? ?? 'default',
    );
  }
}

class FeatureImage {
  final String url;
  final String caption;

  /// True for a landscape source (e.g. an Android TV screenshot) so the UI
  /// can lay it out in a wide box instead of the portrait box sized for
  /// phone screenshots. Defaults to false since most existing screenshots
  /// are phone portrait shots.
  final bool landscape;

  const FeatureImage({required this.url, this.caption = '', this.landscape = false});

  factory FeatureImage.fromJson(dynamic json) {
    if (json is String) {
      return FeatureImage(url: json);
    } else if (json is Map<String, dynamic>) {
      return FeatureImage(
        url: json['url'] as String? ?? '',
        caption: json['caption'] as String? ?? '',
        landscape: json['landscape'] as bool? ?? false,
      );
    }
    return const FeatureImage(url: '');
  }
}

class MilestoneModel {
  final String date; // ISO 'YYYY-MM-DD'
  final String title;
  final String description;
  final String iconUrl;
  final FeatureImage screenshot; // FeatureImage(url:'') = no screenshot

  MilestoneModel({
    required this.date,
    required this.title,
    required this.description,
    this.iconUrl = '',
    this.screenshot = const FeatureImage(url: ''),
  });

  factory MilestoneModel.fromJson(Map<String, dynamic> json) {
    return MilestoneModel(
      date: json['date'] as String? ?? '',
      title: json['title'] as String? ?? '',
      description: json['description'] as String? ?? '',
      iconUrl: json['iconUrl'] as String? ?? '',
      screenshot: json['screenshot'] != null
          ? FeatureImage.fromJson(json['screenshot'])
          : const FeatureImage(url: ''),
    );
  }

  DateTime get parsedDate {
    if (date.isEmpty) return DateTime(1970);
    return DateTime.tryParse(date) ??
        DateTime.tryParse(date.replaceFirst(' ', 'T')) ??
        DateTime(1970);
  }

  bool get isLive {
    final t = title.toLowerCase();
    return t.contains('live') || (t.contains('play store') && t.contains('published'));
  }

  String get formattedDate {
    if (date.isEmpty) return '';
    final dt = DateTime.tryParse(date);
    if (dt == null) return date;

    const months = [
      'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
      'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
    ];
    final month = months[dt.month - 1];
    final day = dt.day;
    final year = dt.year;

    final hasTime = date.contains(':');
    if (!hasTime) {
      return '$month $day, $year';
    }

    final hour = dt.hour == 0 ? 12 : (dt.hour > 12 ? dt.hour - 12 : dt.hour);
    final minute = dt.minute.toString().padLeft(2, '0');
    final ampm = dt.hour >= 12 ? 'PM' : 'AM';

    return '$month $day, $year • $hour:$minute $ampm';
  }
}

class AppLink {
  final String type;
  final String url;

  AppLink({required this.type, required this.url});

  factory AppLink.fromJson(Map<String, dynamic> json) {
    return AppLink(
      type: (json['type'] ?? json['title']) as String? ?? 'Link',
      url: json['url'] as String? ?? '',
    );
  }
}
