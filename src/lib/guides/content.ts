import type { Locale } from '@/lib/i18n/routing';

interface GuideSection {
  heading: string;
  paragraphs?: readonly string[];
  steps?: readonly string[];
}

interface GuideCopy {
  title: string;
  description: string;
  sections: readonly GuideSection[];
}

interface Guide {
  slug: string;
  toolId: string;
  extraToolId?: string;
  copy: Record<Locale, GuideCopy>;
}

export const guides: readonly Guide[] = [
  {
    slug: 'vietnamese-touch-typing',
    toolId: 'B06',
    copy: {
      vi: {
        title: 'Luyện gõ 10 ngón tiếng Việt theo từng hàng phím',
        description:
          'Tập từ hàng phím cơ sở, luyện gõ tiếng Việt có dấu và dùng bài test 60 giây để theo dõi tốc độ, độ chính xác.',
        sections: [
          {
            heading: 'Đặt tay lên hàng phím cơ sở',
            paragraphs: [
              'Với bàn phím QWERTY, đặt bốn ngón tay trái lên A, S, D, F và bốn ngón tay phải lên J, K, L, dấu chấm phẩy. Tìm gờ nhỏ trên F và J bằng hai ngón trỏ. Dùng một trong hai ngón cái để gõ phím cách. Sau mỗi lần vươn tới phím khác, đưa ngón về vị trí ban đầu.',
              'Trong công cụ Tốc độ gõ tiếng Việt, mở Hướng dẫn gõ 10 ngón để xem cả bàn phím và hai bàn tay minh họa. Quan sát ngón được tô sáng cho ký tự mẫu tiếp theo, sau đó thử tìm phím mà vẫn nhìn màn hình.',
            ],
          },
          {
            heading: 'Tập theo từng hàng rồi ghép thành câu',
            steps: [
              'Vào Luyện tự do, chọn nhóm Hàng phím và bài Hàng phím cơ sở. Tập các cụm ngắn như “asdf jkl;”, sau đó thử bài vươn ngón tới G và H.',
              'Tập hàng trên Q–P, hàng dưới Z–M rồi hàng số. Đưa ngón về hàng cơ sở sau mỗi lần vươn phím. Nếu Telex đổi chuỗi ký tự của bài tập hàng phím, có thể chuyển EVKey sang E trong lượt đó.',
              'Khi chuyển sang Văn bản hoặc Lỗi dấu, bật lại bộ gõ tiếng Việt. Tập chậm với các cặp dễ nhầm như “sửa” và “sữa”, hoặc các mẫu có ă, â và ơ. Sơ đồ chỉ phím gốc, còn bộ gõ giúp nhập đủ chữ và dấu.',
            ],
          },
          {
            heading: 'Theo dõi tốc độ và độ chính xác',
            paragraphs: [
              'Chọn cùng một bài 60 giây để lấy mốc trước và sau vài buổi luyện. So sánh cả WPM lẫn độ chính xác. Device Lab quy đổi WPM theo 5 ký tự đúng và tính độ chính xác từ nội dung cuối lượt. Sau mỗi lượt, xem nhóm lỗi dấu rồi chọn một bài luyện tương ứng cho buổi tiếp theo.',
            ],
          },
        ],
      },
      en: {
        title: 'Vietnamese touch typing practice by keyboard row',
        description:
          'Start on the home row, practise Vietnamese accents and track speed and accuracy with a 60-second typing test.',
        sections: [
          {
            heading: 'Place your fingers on the home row',
            paragraphs: [
              'On a QWERTY keyboard, rest your left fingers on A, S, D and F and your right fingers on J, K, L and the semicolon. Find the raised marks on F and J with your index fingers. Use either thumb for the space bar. Return each finger to its home position after reaching for another key.',
              'Open the touch typing guide in the Vietnamese typing test to see the keyboard and both hands. Check which finger is highlighted for the next character, then find the key while keeping your eyes on the screen.',
            ],
          },
          {
            heading: 'Practise each row before moving to sentences',
            steps: [
              'Open Free practice, select the keyboard-row exercises and start on the Home row. Try a short sequence such as “asdf jkl;”, then practise reaching G and H.',
              'Move through the upper row from Q to P, the lower row from Z to M and the number row. Return your fingers to the home row after each reach. If Telex rewrites a drill sequence, you can switch EVKey to E for that drill.',
              'Switch your Vietnamese input method back on for text and accent exercises. Go slowly with similar words such as “sửa” and “sữa”, or practise letters such as ă, â and ơ. The diagram highlights the base key. Your input method supplies the Vietnamese letters and accents.',
            ],
          },
          {
            heading: 'Track speed and accuracy',
            paragraphs: [
              'Use the same 60-second exercise before and after a few practice sessions. Compare both WPM and accuracy. Device Lab counts five correct characters as one word for WPM and scores accuracy from the final text. Review your accent errors and pick a matching drill for your next session.',
            ],
          },
        ],
      },
    },
  },
  {
    slug: 'evkey-dd-backspace',
    toolId: 'B01',
    extraToolId: 'B05',
    copy: {
      vi: {
        title: 'Vì sao EVKey gõ dd lại hiện Backspace khi test bàn phím?',
        description:
          'Hiểu cách Telex đổi dd thành đ, đối chiếu chế độ V và E, rồi kiểm tra lại phím D và Backspace trên trình duyệt.',
        sections: [
          {
            heading: 'Telex thay chữ d đã nhập thành đ',
            paragraphs: [
              'Khi EVKey ở chế độ V và dùng Telex, gõ dd trong ô văn bản tạo chữ đ. Để thay chữ d đầu tiên, bộ gõ có thể gửi Backspace rồi chèn ký tự mới. Nếu trình duyệt nhận sự kiện chỉnh sửa đó, sơ đồ bàn phím có thể sáng Backspace dù tay bạn chỉ bấm D. Luồng nhận được có thể khác theo ứng dụng và trình duyệt.',
            ],
          },
          {
            heading: 'Đối chiếu cùng thao tác ở chế độ E và V',
            steps: [
              'Mở Kiểm tra bàn phím, chuyển EVKey sang E rồi kích hoạt vùng thử. Nhấn và thả D hai lần, sau đó nhấn Backspace thật một lần. Ghi nhớ phím nào được công cụ nhận.',
              'Thử lại ở chế độ V với Telex. Gõ dd trong một ô soạn văn bản để xem chữ đ, rồi lặp thao tác D trong vùng thử. Nếu Backspace chỉ xuất hiện trong lượt V, kết quả phù hợp với việc bộ gõ thay chữ.',
              'Nếu muốn giữ EVKey ở chế độ V, bật Tương thích EVKey qua keyup (A–Z) trong Kiểm tra bàn phím, rồi kích hoạt lại vùng thử. Chế độ này chỉ đánh dấu mã chữ A–Z khi trình duyệt nhận sự kiện thả hợp lệ. Đổi chế độ sẽ đặt lại phiên thử.',
            ],
          },
          {
            heading: 'Đọc đúng kết quả của chế độ tương thích',
            paragraphs: [
              'D đã sáng cho biết trình duyệt nhận được ít nhất một sự kiện thả KeyD hợp lệ. Chế độ này không đo số lần nhấn, giữ phím, rollover, Key Chatter hay Backspace. Muốn kiểm tra các phép đo đó, chuyển bộ gõ sang E hoặc chọn kiểu nhập English (ENG) rồi thử lại ở chế độ thường.',
              'Keyboard Event Inspector giúp xem key, code và loại sự kiện mà trình duyệt hiển thị. Một Backspace trong nhật ký cho thấy trình duyệt đã nhận sự kiện đó. Hãy đối chiếu thao tác ở E và V trước khi kết luận về bàn phím.',
            ],
          },
        ],
      },
      en: {
        title: 'Why typing dd with EVKey can show Backspace',
        description:
          'See how Telex turns dd into đ, compare EVKey’s Vietnamese and English modes, and retest D and Backspace in your browser.',
        sections: [
          {
            heading: 'Telex replaces the first d with đ',
            paragraphs: [
              'With EVKey in Vietnamese mode (V) and Telex selected, typing dd in a text field produces đ. To replace the first d, the input method may send Backspace before inserting the new character. If the browser receives that edit as a key event, the tester can highlight Backspace while you are pressing D. The events can vary by app and browser.',
            ],
          },
          {
            heading: 'Compare the same keystrokes in E and V',
            steps: [
              'Open Keyboard Tester, switch EVKey to English mode (E) and activate the test area. Press and release D twice, then press Backspace once. Note which keys the tester receives.',
              'Repeat in Vietnamese mode (V) with Telex. Type dd in a text field to see đ, then repeat the D presses in the test area. If Backspace appears only in V, the result is consistent with the input method rewriting the text.',
              'To keep EVKey in V, enable EVKey keyup compatibility (A–Z) in Keyboard Tester and reactivate the area. This mode marks A–Z codes when the browser receives a valid release event. Switching modes resets the test session.',
            ],
          },
          {
            heading: 'Interpret compatibility mode results',
            paragraphs: [
              'A highlighted D means the browser received at least one valid KeyD release. Compatibility mode does not measure press counts, hold timing, rollover, key chatter or Backspace. For those checks, switch to E or the English (ENG) input layout and return to standard mode.',
              'Use Keyboard Event Inspector to see the reported key, code and event type. A Backspace entry means the browser received that event. Compare the outcome in E and V before drawing conclusions about your keyboard.',
            ],
          },
        ],
      },
    },
  },
  {
    slug: 'key-chatter-vs-auto-repeat',
    toolId: 'B03',
    extraToolId: 'B05',
    copy: {
      vi: {
        title: 'Phân biệt phím gõ đúp và tự lặp khi giữ phím',
        description:
          'So sánh sự kiện nhấn, thả và auto-repeat để nhận biết khi nào nên thử Key Chatter cho phím bị lặp.',
        sections: [
          {
            heading: 'Giữ phím có thể tạo auto-repeat bình thường',
            paragraphs: [
              'Khi giữ một phím chữ, hệ điều hành có thể lặp ký tự sau một khoảng chờ. Trên các trình duyệt hỗ trợ, những sự kiện keydown lặp đó có repeat=true. Thả tay thường kết thúc chuỗi. Nếu chỉ thấy “aaaa” khi giữ A, hãy đối chiếu bộ đếm auto-repeat trong công cụ trước.',
            ],
          },
          {
            heading: 'Gõ đúp xuất hiện sau một lần bấm ngắn',
            paragraphs: [
              'Nếu vừa bấm rồi thả A một lần mà văn bản thường hiện “aa”, hãy xem nhật ký sự kiện. Một chuỗi nghi ngờ có thể gồm hai sự kiện nhấn riêng của cùng mã phím trong khoảng rất ngắn, có sự kiện thả xen giữa và không mang cờ auto-repeat. Bộ gõ, phần mềm gán phím và hành vi trình duyệt cũng có thể ảnh hưởng tới kết quả quan sát.',
            ],
          },
          {
            heading: 'Thử riêng từng kiểu nhấn trong Key Chatter',
            steps: [
              'Chuyển bộ gõ tiếng Việt sang E hoặc English (ENG), rồi kích hoạt vùng thử. Giữ phím cần kiểm tra cho đến khi thấy lặp, sau đó thả để xem bộ đếm auto-repeat.',
              'Đặt lại và kích hoạt vùng thử lần nữa. Bấm từng lần ngắn, cách nhau rõ ràng. Xem số lần nhấn nghi ngờ và mở nhật ký để đối chiếu keydown, keyup và repeat. Key Chatter dùng ngưỡng thời gian do bạn chọn để đánh dấu cặp nhấn gần nhau.',
              'Nếu nhiều lượt bấm ngắn vẫn tạo hai lần nhấn, thử lại trong ứng dụng khác hoặc với bàn phím khác nếu có. So sánh cùng cách bấm và cùng ngưỡng. Cặp nhấn gần nhau là dấu hiệu để kiểm tra tiếp, chưa đủ để xác nhận switch hỏng.',
            ],
          },
        ],
      },
      en: {
        title: 'Key chatter vs auto-repeat: why a key types twice',
        description:
          'Compare key presses, releases and auto-repeat to decide when to use a key chatter test for a double-typing key.',
        sections: [
          {
            heading: 'Holding a key can trigger normal auto-repeat',
            paragraphs: [
              'Hold down a letter and your operating system may repeat the character after a short delay. Supporting browsers report those repeated keydown events with repeat=true. Releasing the key usually ends the sequence. If “aaaa” only appears while you hold A, check the auto-repeat counter first.',
            ],
          },
          {
            heading: 'Double typing happens after a short tap',
            paragraphs: [
              'If a single tap on A regularly produces “aa”, check the event log. A suspicious sequence can contain two separate presses of the same key code in quick succession, with a release between them and the auto-repeat flag unset. Input methods, remapping software and browser behaviour can also affect the events you see.',
            ],
          },
          {
            heading: 'Test holds and taps separately in Key Chatter',
            steps: [
              'Switch your Vietnamese input method to E or English (ENG) and activate the test area. Hold the key until it repeats, then release it and check the auto-repeat counter.',
              'Reset and activate the area again. Make short taps with a clear pause between them. Check the flagged presses and open the event log to compare keydown, keyup and repeat. Key Chatter uses your selected timing threshold to flag closely spaced presses.',
              'If short taps still produce two presses on several attempts, try another app or keyboard if available. Compare using the same tapping pattern and threshold. A short interval is a reason to investigate further. It cannot establish that a switch has failed.',
            ],
          },
        ],
      },
    },
  },
];

export const guidesPath = '/guides';

export function guidePath(slug: string) {
  return `${guidesPath}/${slug}`;
}
