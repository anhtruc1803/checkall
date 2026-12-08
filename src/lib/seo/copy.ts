import type { Locale } from '@/lib/i18n/routing';

interface MetadataCopy {
  title: string;
  description: string;
}

export const homeMetadataCopy: Record<Locale, MetadataCopy> = {
  vi: {
    title: 'Kiểm tra thiết bị online và tiện ích | Device Lab',
    description:
      'Kiểm tra bàn phím, màn hình, chuột và micro ngay trên trình duyệt. Thử tốc độ gõ tiếng Việt hoặc dùng các tiện ích hằng ngày miễn phí.',
  },
  en: {
    title: 'Online Device Tests and Utilities | Device Lab',
    description:
      'Test your keyboard, screen, mouse and microphone in your browser. Check your Vietnamese typing speed or use free everyday utilities.',
  },
};

export const toolMetadataCopy: Partial<Record<string, Record<Locale, MetadataCopy>>> = {
  B01: {
    vi: {
      title: 'Kiểm tra bàn phím online',
      description:
        'Test từng phím trên bàn phím laptop hoặc máy tính. Xem phím đang giữ, phím đã nhận và hướng dẫn kiểm tra khi dùng UniKey hoặc EVKey.',
    },
    en: {
      title: 'Online Keyboard Tester',
      description:
        'Test individual keys on a laptop or desktop keyboard. See held and detected keys, track layout coverage and check for input method interference.',
    },
  },
  B06: {
    vi: {
      title: 'Test tốc độ gõ tiếng Việt 60 giây',
      description:
        'Kiểm tra WPM và độ chính xác khi gõ tiếng Việt có dấu. Xem lỗi dấu, luyện gõ 10 ngón hoặc thi gõ trên bảng xếp hạng tuần.',
    },
    en: {
      title: 'Vietnamese Typing Test in 60 Seconds',
      description:
        'Measure WPM and accuracy with Vietnamese text. Review accent errors, practice touch typing or compete on the weekly leaderboard.',
    },
  },
  B03: {
    vi: {
      title: 'Kiểm tra phím bị lặp (Key Chatter)',
      description:
        'Dùng Key Chatter để kiểm tra chuỗi nhấn nhanh khi bàn phím gõ đúp. Xem sự kiện nhấn, thả và phân biệt với tự lặp khi giữ phím.',
    },
    en: {
      title: 'Key Chatter Test for Double Typing',
      description:
        'Check for rapid repeat presses when your keyboard types twice. Review keydown and keyup events separately from held-key auto-repeat.',
    },
  },
};
