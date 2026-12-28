export interface ActivityItem {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  timeLabel: string;
  locationLabel: string;
  summary: string;
  description: string;
  highlights: string[];
  imageSrc: string;
  imageAlt: string;
  isTentative: boolean;
  tentativeNote?: string;
  ctaLabel?: string;
  ctaHref?: string;
  accentTone: "forest" | "ivory" | "beige";
}

export interface ScheduleSlot {
  id: string;
  startTime: string;
  endTime: string;
  time: string;
  title: string;
  description: string;
  subItems?: string[];
  iconName?: "users" | "music" | "mic" | "sparkles" | "flame" | "camera" | "store" | "calendar";
  isHighlight?: boolean;
  location: string;
  category: string;
  isTentative: boolean;
  activitySlug?: string;
  registrationHref?: string;
  registrationLabel?: string;
  imageSrc?: string;
}

export interface ScheduleDay {
  dateKey: string;
  dateLabel: string;
  dayNumberLabel: string;
  themeName: string;
  themeTitle: string;
  themeSubtitle: string;
  ceremonyTitle?: string;
  ceremonyVenue?: string;
  slots: ScheduleSlot[];
}

export interface ExhibitorPreview {
  id: string;
  name: string;
  category: string;
  description: string;
  boothLabel: string;
  isProvisionalSlot: boolean;
}

export interface NewsArticle {
  slug: string;
  title: string;
  publishedAt: string;
  category: string;
  excerpt: string;
  content: string[];
  isProvisionalNotice?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: string;
  imageSrc: string;
  isRealEventPhoto: boolean;
  aspect: "landscape" | "portrait" | "square";
}
