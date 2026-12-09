# Triển khai và vận hành

## Phát hành SEO Milestone 2 — 09/12/2026

Production chạy `c3ad1d25c78ec5c00d2cbf04dc8d267e04807115`, image `device-lab:seo-milestone-2-c3ad1d2-20261209`. ID image là `sha256:f2d20824f477372998268130b7c3543e1a5dd263922fe1d17955cf90ed295d8c`. SHA-256 gói `git archive` là `443291d467201b89d98318d9db52efe78d92a6c43aa4c47c1ed5f24032e5fe0e`. Trước khi chuyển, đúng commit này đạt CI sạch, hai bộ Lighthouse và kiểm thử VPS bằng bản sao SQLite trong volume riêng. [Mã phát hành](https://github.com/anhtruc1803/checkall/commit/c3ad1d25c78ec5c00d2cbf04dc8d267e04807115) · [CI sạch](https://github.com/anhtruc1803/checkall/actions/runs/48208067629)

Đã tạo và xác minh bản sao SQLite trực tuyến tại `/opt/device-lab/backups/seo-milestone-2-c3ad1d2/pre-cutover.sqlite` với quyền `0600`. Bản mới dùng tiếp cơ sở dữ liệu bảng tuần, volume hiện có và schema 1. `PRAGMA quick_check` trả `ok` và có một tuần đang mở. Giữ image và thư mục bản `seo-milestone-1-8a18f24` cùng `shared/nginx.conf.before-seo-milestone-2-c3ad1d2` để khôi phục. Nếu cần chuyển ngược ứng dụng, giữ volume để bảo toàn điểm mới.

HTTPS `/api/health` trả 200 với `X-Device-Lab-Release: c3ad1d2`. Container healthy, Node.js chỉ dùng mạng Docker nội bộ và cấu hình Nginx hợp lệ. Lượt xác minh ghi nhận 0 dòng lỗi trong log app và Nginx. Origin và HTTPS công khai đều xác nhận sitemap 134 URL, `robots.txt`, metadata VI/EN và liên kết hai chiều giữa bài hướng dẫn với công cụ. [Danh mục công khai](https://a.ap.vn/vi/guides)

## Phát hành SEO Milestone 1 — 08/12/2026

Production chạy ứng dụng `8a18f240a670422bfa04295af458fd0ea7e93615`, image `device-lab:seo-milestone-1-8a18f24-20261208`. ID image là `sha256:b8ee05e6a07514ba9229652b603cdd1fe37695afa8f9eb89aace58c6f3a61985`. SHA-256 gói `git archive` là `f83aa68d38bca71c302398aff4233b8d9f70d82baab4b4d504566414027ec017`. Commit CI `bd74f6a` khác ứng viên ở hai file E2E. Phần mã và cấu hình dùng khi chạy khớp ứng viên đã đo Lighthouse. [Mã ứng dụng](https://github.com/anhtruc1803/checkall/commit/8a18f240a670422bfa04295af458fd0ea7e93615) · [CI sạch](https://github.com/anhtruc1803/checkall/actions/runs/48030378267) · [Lighthouse](https://github.com/anhtruc1803/checkall/actions/runs/48023247324)

Trước khi chuyển, container ứng viên được kiểm tra bằng bản sao SQLite trong volume riêng. Khi chuyển, tạo và xác minh bản sao SQLite trực tuyến tại `/opt/device-lab/backups/seo-milestone-1-8a18f24/pre-cutover.sqlite` với quyền `0600`. Bản production dùng tiếp cùng volume và cơ sở dữ liệu bảng tuần, schema 1. `PRAGMA quick_check` trả `ok`, có một tuần đang mở và quản trị đọc được các tuần đã chốt. Giữ image và thư mục bản `angular-circuit-be52d2c` cùng `shared/nginx.conf.before-seo-milestone-1-8a18f24` để quay lại. Khi khôi phục ứng dụng, giữ volume hiện tại để bảo toàn điểm phát sinh sau phát hành.

HTTPS `/api/health` trả 200 và header `X-Device-Lab-Release: 8a18f24`. App healthy, Node.js chỉ lắng nghe trên mạng Docker nội bộ, Nginx qua kiểm tra cấu hình. Lượt xác minh ghi nhận 0 dòng lỗi trong log app và Nginx. Kiểm tra trực tiếp origin và HTTPS công khai cùng xác nhận tám trang có metadata mới, `hreflang` thống nhất, sitemap 126 URL và robots.txt trỏ sitemap đúng. Tên miền cũ vẫn chuyển `308` và giữ đường dẫn cùng tham số đề thi. [Trang đang chạy](https://a.ap.vn/vi)

## Phát hành nền vi mạch 45° — 08/12/2026

Ứng dụng production dùng commit `be52d2c767e058583920bb4aacfeb681f73db927` và image `device-lab:angular-circuit-be52d2c-20261207`. ID image là `sha256:15b22bd2e11734c5763012bcc4ddba1f0e87549afd2a1685fcfc150814832137`. SHA-256 gói `git archive` là `9c34776c80d78b36d6e2ab3642f019c4a8994393e67871a0973aae5a4e63f6e2`. [Commit ứng dụng](https://github.com/anhtruc1803/checkall/commit/be52d2c767e058583920bb4aacfeb681f73db927)

Trước khi chuyển production, CI Linux sạch đạt 602 bài unit/tích hợp, 590 bài E2E và Docker smoke. Lighthouse mobile đo 48 lượt trên tám trang đại diện, median 100/100 trên cả tám trang của ứng viên. Container ứng viên trên VPS dùng volume và bản sao SQLite riêng để xác minh nền vi mạch, thẻ thiết bị, 52 công cụ, 104 trang VI/EN, 126 URL sitemap và quyền truy cập bảng tuần. [CI sạch](https://github.com/anhtruc1803/checkall/actions/runs/47795221194) · [Lighthouse mobile](https://github.com/anhtruc1803/checkall/actions/runs/47795263745)

Đã tạo và kiểm tra bản sao SQLite trực tuyến tại `/opt/device-lab/backups/angular-circuit-be52d2c/pre-cutover.sqlite` với quyền `0600`. Ứng dụng tiếp tục dùng volume `device-lab_typing-leaderboard`, file dữ liệu hiện có và schema 1. Sau khi chuyển, `PRAGMA quick_check` trả `ok`, có một tuần đang mở và quản trị đọc được các tuần đã chốt. Giữ image và thư mục bản `site-backdrop-fa3d4d8` cùng cấu hình `shared/nginx.conf.before-angular-circuit-be52d2c` để khôi phục. Chuyển bản ứng dụng về image trước bằng Compose, nạp lại cấu hình Nginx trước đó và giữ volume hiện tại để bảo toàn điểm phát sinh sau phát hành.

HTTPS `/api/health` trả 200 với `X-Device-Lab-Release: be52d2c`. Container healthy, cổng Node.js chỉ dùng nội bộ Docker, cấu hình Nginx hợp lệ. Log ứng dụng và Nginx có 0 dòng lỗi trong lượt xác minh. Playwright kiểm tra bảng tuần theo đề, email được giữ riêng, API quản trị chặn khách, tải hai khổ PNG và mở trực tiếp nhật ký Key Chatter trên Chromium giả lập mobile. Phiên xác minh không gửi điểm thử lên bảng công khai. [Trang đang chạy](https://a.ap.vn/vi)

## Phát hành nền kỹ thuật và giao diện Thi gõ — 04/12/2026

Ứng dụng production dùng commit `fa3d4d85cf59466fa8ebcca921765c64a8cc414d` và image `device-lab:site-backdrop-fa3d4d8-20261204`. ID image là `sha256:59c062330fa9b2783d09df780833ea102577f29a05adb92dbe8b0caf21793e86`. SHA-256 gói `git archive` là `d489e8182b95579225221126ebcf6c02b8d05d8fab9b23d9ae6ea5727e3687b5`. [Commit ứng dụng](https://github.com/anhtruc1803/checkall/commit/fa3d4d85cf59466fa8ebcca921765c64a8cc414d)

Trước khi chuyển bản, CI Linux sạch đạt kiểm thử ứng dụng và Docker smoke. Lighthouse mobile đạt median 96–99 trên trang chủ, Tiện ích và Thi gõ ở VI/EN. Container ứng viên trên VPS dùng bản sao SQLite trong volume riêng để kiểm tra 52 công cụ, 104 trang VI/EN, 126 URL sitemap, bảng tuần và phân quyền. [CI sạch](https://github.com/anhtruc1803/checkall/actions/runs/47286741601) · [Lighthouse mobile](https://github.com/anhtruc1803/checkall/actions/runs/47286741472)

Đã sao lưu SQLite trực tuyến trước khi chuyển bản và kiểm tra tính toàn vẹn bản sao tại `/opt/device-lab/backups/site-backdrop-fa3d4d8/pre-cutover.sqlite` với quyền `0600`. Ứng dụng tiếp tục dùng volume `device-lab_typing-leaderboard` và file cơ sở dữ liệu hiện có. Schema giữ phiên bản 1. Sau chuyển bản, `PRAGMA quick_check` trả `ok` và tuần đang mở cùng các tuần đã chốt vẫn đọc được. Image bản `25d2920`, cấu hình Nginx trước khi chuyển và bản sao SQLite được giữ để khôi phục khi cần.

HTTPS `/api/health` trả 200 với header `X-Device-Lab-Release: fa3d4d8`. Container healthy, Node.js chạy trên mạng nội bộ Docker, Nginx qua kiểm tra cấu hình. Kiểm tra sau triển khai xác nhận nền mới, bảng tuần VI/EN, hai khổ PNG, phản hồi 401 cho API quản trị khi chưa xác thực và sitemap đủ 126 URL. Phiên kiểm tra HTTPS chỉ đọc bảng và xuất PNG, không ghi điểm thử lên bảng công khai. Log Nginx và ứng dụng không có dòng lỗi tại thời điểm kiểm tra. [Trang đang chạy](https://a.ap.vn/vi)

## Đã phát hành bảng xếp hạng Thi gõ theo tuần — 04/12/2026

a.ap.vn phục vụ `25d2920a8c1bc604926f21daaf3b2aab76a84103`, image `device-lab:typing-weekly-25d2920-20261204` có ID `sha256:f1a71f02146c95e9bdbc0e3d9b052cf7674fa1b70a73c42e72229c27daadb4bb`. SHA256 của archive source là `855486da8d8bcc7d182fc3969547f751fdad3083509c663cef037e1ad5f65c4a`. CI Linux đạt 602 unit/tích hợp, 582 E2E và Docker smoke. Đã đối chiếu 36 lượt Lighthouse sạch trước chuyển, median mobile 99–100. Ứng viên VPS dùng container và volume riêng để thử restart, đăng nhập, email, ẩn điểm, chốt tuần, xóa kỳ và diễn tập nâng SQLite. [Commit](https://github.com/anhtruc1803/checkall/commit/25d2920a8c1bc604926f21daaf3b2aab76a84103) · [CI](https://github.com/anhtruc1803/checkall/actions/runs/47261950372) · [Lighthouse](PERFORMANCE.md#bảng-xếp-hạng-thi-gõ-theo-tuần--lighthouse-trước-chuyển-04122026)

Khi chuyển, đã dừng tiến trình ghi cũ, sao lưu SQLite rồi khởi động bản mới với `TYPING_LEADERBOARD_DB=/var/lib/device-lab/typing-weekly-25d2920.sqlite` trong volume hiện có. Bản mới tự nâng schema, đưa một kết quả cũ vào tuần lưu trữ và giữ thứ tự, nội dung lẫn trạng thái ẩn. Đã so sánh tất cả trường cũ giữa nguồn và kho lưu trữ, kiểm tra `PRAGMA quick_check` và xác nhận có đúng một tuần đang mở. Bản cũ giữ file SQLite riêng, Nginx giữ cấu hình khôi phục ở `shared/nginx.conf.before-typing-weekly-25d2920`. File `backups/typing-weekly-25d2920/pre-cutover.sqlite` thuộc `root:root` với quyền `600` trên VPS. Khi khôi phục ở thời điểm về sau, giữ file SQLite của release mới để đối chiếu những điểm phát sinh sau chuyển.

Kiểm tra HTTPS xác minh trang quản trị VI/EN yêu cầu đăng nhập, cookie có `Secure`, `HttpOnly` và `SameSite=Strict`, API công khai không trả email, API quản trị vô danh trả 401 và phản hồi bảng hạng có `no-store`. Guest tải đúng PNG 1200 × 630 và 1080 × 1080 sau một lượt thử trong trình duyệt mà chưa gửi email. Origin kiểm tra 52 công cụ, 104 trang VI/EN và sitemap 126 URL. App healthy, cổng Node nội bộ và log ứng dụng, Nginx ghi 0 dòng lỗi trong lượt xác minh. Không chốt hoặc xóa kỳ trên dữ liệu production trong đợt kiểm thử.

## Bảng xếp hạng Thi gõ theo tuần — bản local, 04/12/2026

Ứng viên dùng lại `TYPING_LEADERBOARD_DB` và `TYPING_LEADERBOARD_ADMIN_KEY`. Khi mở SQLite lần đầu, schema tuần được nâng trong một transaction. Các lượt đã lưu trước đó chuyển vào tuần lưu trữ riêng và giữ trạng thái ẩn. Tuần đang mở khởi tạo trống. Vé bắt đầu mới được gắn mã tuần để từ chối gửi sau khi chốt.

Email nằm trong SQLite và chỉ được đọc qua API quản trị có phiên hợp lệ. Giới hạn quyền truy cập file dữ liệu và các bản sao lưu như với dữ liệu liên hệ. Xóa theo tuần hoặc tháng tác động bản ghi trong cơ sở dữ liệu đang chạy. Các bản sao lưu riêng có vòng đời độc lập. Khi có yêu cầu phát hành, sao lưu SQLite trước khi nâng schema và xác minh khả năng khôi phục trên một bản sao. Bản local chưa được triển khai lên máy chủ.

## Bảng xếp hạng Thi gõ công khai — 27/11/2026

a.ap.vn phục vụ commit `2c28b1f036ccd351a795a89ac7216362cd20ab1c` từ `main`. Cả hai đề `morning-v1` và `riverside-v1` có bảng hạng VI/EN cho người xem. Trang quản trị riêng cần mã do máy chủ xác thực, sử dụng phiên ký số 2 giờ và có quyền ẩn kết quả. Bản phát hành giữ đủ 52 công cụ và tải ảnh kết quả 1200 × 630, 1080 × 1080. [Commit phát hành](https://github.com/anhtruc1803/checkall/commit/2c28b1f036ccd351a795a89ac7216362cd20ab1c)

CI Linux trên đúng commit đạt typecheck, lint, quét secret, 598 unit và tích hợp trên 48 file, build 136 mục và 578 E2E. Sáu ca Permissions Policy kiểm tra theo khả năng native của Firefox và WebKit được bỏ qua. Bốn ca bảng hạng công khai đạt trên Chromium, Firefox, WebKit và Chromium mobile. WebKit được chạy bằng Playwright. [Kết quả CI sạch và Docker](https://github.com/anhtruc1803/checkall/actions/runs/45921564867)

Trước khi chuyển website, Lighthouse mobile đo 36 lượt trên runner Linux. Mỗi bản đo sáu trang, ba lượt với profile Chromium mới trên mỗi trang. Bốn trang đề thi của ứng viên đều gọi thành công API bảng hạng có SQLite. Median Accessibility, Best Practices và SEO đạt 100 trên sáu trang công khai của ứng viên. [HTML và JSON Lighthouse](https://github.com/anhtruc1803/checkall/actions/runs/45921565883)

| Trang | Performance VI trước → sau | Performance EN trước → sau | LCP VI sau | LCP EN sau |
| --- | ---: | ---: | ---: | ---: |
| Trang chủ | 98 → 99 | 98 → 98 | 1.213 ms | 1.212 ms |
| Buổi sáng trong ngõ | 91 → 90 | 91 → 90 | 3.565 ms | 3.540 ms |
| Khảo sát ven sông | 91 → 90 | 91 → 90 | 3.566 ms | 3.550 ms |

Median FCP của bốn trang đề thi là 1.061–1.062 ms, TBT 74–99 ms và CLS 0,0009–0,002. JavaScript truyền 229.221 byte trên mỗi trang đề thi, tăng 2.324 byte so với đường dẫn tương ứng của bản trước. Median LCP của bốn trang tăng từ 3.375–3.428 ms lên 3.540–3.566 ms. Chrome chạy ba lượt mới cho từng trang và kiểm tra URL gồm mã đề.

Archive Git có SHA256 `844ec59b32ca7ca9e31fa917a5dee8d05476bcb527b2ac664f2cfc6baaeaa80c`. Image `device-lab:typing-public-2c28b1f-20261127` có ID `sha256:2ddd194d41e99d36faf8a10dc7da6628214fe3d9eac11d365a7cd0eb2eeb8a5e`. CI Docker và ứng viên VPS cô lập chứng minh điểm vẫn có sau restart và trạng thái ẩn còn sau thay container. Ứng viên dùng dữ liệu và mã thử riêng. Production bắt đầu với volume `device-lab_typing-leaderboard` tại `/var/lib/device-lab`. Quản trị dùng mã mới trong `.env` quyền `600` trên VPS. Người vận hành giữ volume khi thay container hoặc khôi phục bản trước.

Nginx nạp mã release `2c28b1f` và origin HTTPS xác minh bảng hạng của cả hai đề, trang đăng nhập VI/EN, `no-store`, cookie `Secure`, `HttpOnly`, `SameSite=Strict` và đăng xuất. Origin cũng xác minh 104 trang công cụ, sitemap 126 URL và Node chỉ dùng cổng nội bộ. Đường dẫn `/opt/device-lab/current` trỏ đến `releases/typing-public-2c28b1f`. Giữ bản `media-tools-5e2d205` và cấu hình `shared/nginx.conf.before-typing-public-2c28b1f` để khôi phục.

Chromium kiểm tra trực tiếp a.ap.vn, xác minh healthcheck, cả hai danh mục, sitemap 126 URL và mã release, canonical, hreflang, CSP và Permissions Policy trên 12 trang đại diện. Luồng thi gõ chạy đủ 60 giây, tải hai file PNG đúng kích thước, xem điểm qua phiên EN riêng, đăng nhập trang quản trị, ẩn lượt kiểm thử và đăng xuất. Phiên đã đăng nhập được kiểm tra cùng phiên khách độc lập. Lượt kiểm thử đã ẩn khỏi bảng công khai. [Đề thi VI](https://a.ap.vn/vi/keyboard/vietnamese-typing?challenge=morning-v1) · [Đề thi EN](https://a.ap.vn/en/keyboard/vietnamese-typing?challenge=morning-v1)

Sau kiểm thử public, `PRAGMA quick_check` trả `ok`. Container healthy, user `nextjs`, filesystem chỉ đọc ngoài volume và các thư mục tạm, giới hạn 768 MiB và 256 tiến trình, cổng Node nội bộ và không ghi nhận OOM. Log Nginx và ứng dụng ghi nhận 0 lỗi trong lượt kiểm tra, timer Certbot hoạt động.

## Phát hành 52 công cụ và Thi gõ tiếng Việt — 26/11/2026

a.ap.vn đã phục vụ commit `5e2d20543b7b71fd22532b9a41625e26d9ae6799` từ `main` trước khi mở bảng hạng công khai. Bản này gồm U09 Tạo mã QR, U10 Nén và đổi kích thước ảnh, B06 Thi gõ 60 giây có thứ hạng theo đề, lưu theo thao tác và tải ảnh kết quả, cùng lần chỉnh cỡ chữ và menu. Archive từ Git có SHA256 `2d77a1383df160e4bcc258a6ab68a59bd68878f8a6b5bd78a8683ce9e887483d`. [Commit phát hành](https://github.com/anhtruc1803/checkall/commit/5e2d20543b7b71fd22532b9a41625e26d9ae6799)

CI Linux trên đúng commit đạt 589 unit test trên 47 file, build 132 trang, 574 E2E và Docker smoke. Các ca gồm 16 QR và xử lý ảnh, 8 thi gõ, 28 luyện gõ và 12 phản xạ chuột trên Chromium, Firefox, WebKit và Chromium mobile. Sáu ca native Permissions Policy được bỏ qua theo khả năng Firefox/WebKit. [CI sạch](https://github.com/anhtruc1803/checkall/actions/runs/45756396732)

Hai lượt CI trên `df2dad0` dừng ở cùng ca camera ảo WebKit. Đối chiếu tại khung nhìn 720 px cho thấy video bắt đầu tại y=697 px ở bản cũ và y=723 px ở bản mới. Trong ca lỗi, track đã hoạt động và được gắn vào video nhưng `readyState` vẫn bằng 0. Bản `df2dad0` đạt 2/2 lượt khi video nằm trong khung nhìn cao 1.100 px. Commit `5e2d205` đưa vùng video đang ở ngoài khung nhìn vào màn hình khi bấm Bắt đầu. Ở cùng khung 720 px, video bắt đầu tại y=360 px, `readyState` bằng 3 và đạt 2/2 lượt kiểm tra riêng trước khi CI toàn bộ đạt. [Đối chiếu WebKit](https://github.com/anhtruc1803/checkall/actions/runs/45756180085) · [Chạy lại trên bản sửa](https://github.com/anhtruc1803/checkall/actions/runs/45756487260)

Trước khi chuyển website, Lighthouse mobile đo 60 mẫu hợp lệ trên Linux. Có tám trang đo trên cả `09f2bd5` và `5e2d205`, thêm bốn trang mới trên `5e2d205`. Mỗi trang trên mỗi bản có ba mẫu với profile Chromium mới. Median Accessibility, Best Practices và SEO đạt 100 trên 12 trang bản phát hành. [So sánh hai bản](https://github.com/anhtruc1803/checkall/actions/runs/45756556846) · [Báo cáo tiện ích mới](https://github.com/anhtruc1803/checkall/actions/runs/45756556881)

| Trang | Performance VI trước → sau | Performance EN trước → sau |
| --- | ---: | ---: |
| Trang chủ | 100 → 99 | 100 → 100 |
| Tiện ích | 100 → 100 | 100 → 100 |
| Tốc độ gõ tiếng Việt | 100 → 100 | 100 → 100 |
| Webcam Preview | 99 → 99 | 99 → 99 |

| Trang mới | Performance | FCP và LCP (ms) | TBT (ms) | CLS | JavaScript (byte) |
| --- | ---: | ---: | ---: | ---: | ---: |
| Tạo mã QR VI | 99 | 1.063 | 128 | 0,00047 | 212.803 |
| Tạo mã QR EN | 99 | 1.063 | 110 | 0,00086 | 212.803 |
| Xử lý ảnh VI | 99 | 1.062 | 111 | 0,00047 | 213.848 |
| Xử lý ảnh EN | 99 | 1.061 | 102 | 0,02005 | 213.848 |

Ứng viên Docker chạy cô lập, vượt qua healthcheck, restart và shutdown SIGTERM với exit 143. Sau chuyển, `/opt/device-lab/current` trỏ đến `releases/media-tools-5e2d205`, image `device-lab:media-tools-5e2d205-20261126`, ID `sha256:95cb6ed81d37bfaae802b9a003c6df848a30fab88d2f0e36ea90a6c0be530fd1`. Container healthy và dùng cổng Node nội bộ. Nginx kiểm tra cấu hình và reload marker `5e2d205`. Giữ release `typing-drills-09f2bd5` và `shared/nginx.conf.before-media-tools-5e2d205` để khôi phục.

Origin đã xác minh đủ 104 trang công cụ VI/EN, canonical, hreflang, CSP và Permissions Policy. Public xác minh healthcheck, sitemap 126 URL, danh mục 52 công cụ và mã release trên 12 trang đại diện. [QR VI](https://a.ap.vn/vi/utilities/qr-code) · [QR EN](https://a.ap.vn/en/utilities/qr-code) · [Xử lý ảnh VI](https://a.ap.vn/vi/utilities/image-resizer) · [Xử lý ảnh EN](https://a.ap.vn/en/utilities/image-resizer) · [Thi gõ VI](https://a.ap.vn/vi/keyboard/vietnamese-typing?challenge=morning-v1) · [Thi gõ EN](https://a.ap.vn/en/keyboard/vietnamese-typing?challenge=morning-v1)

Playwright chạy trực tiếp trên a.ap.vn với Chromium, Firefox, WebKit và Chromium mobile, đạt 24/24 ca trong 119 giây. Bộ kiểm thử giải mã độc lập ảnh QR tải về, kiểm tra đổi kích thước giữ tỷ lệ và số byte thực, xuất PNG/JPEG và khả năng WebP. Ca Thi gõ xác minh lượt 60 giây, lưu theo thao tác, xếp hạng theo đề và tải hai định dạng ảnh kết quả. Các ca giao diện kiểm tra reflow và axe trong cả hai theme. WebKit dùng Playwright. Camera ảo được kiểm tra trên CI và camera vật lý trên Safari chưa được kiểm tra trong đợt này.

Kiểm tra VPS sau lượt E2E xác nhận container healthy, user `nextjs`, filesystem chỉ đọc, giới hạn 768 MiB và 256 tiến trình, không có cổng Node public và không ghi nhận OOM. Nginx kiểm tra cấu hình thành công, log Nginx và ứng dụng ghi nhận 0 lỗi trong lượt kiểm tra, timer Certbot đang hoạt động.

## Phát hành 31 bài luyện gõ và hướng dẫn hai bàn tay — 25/11/2026

a.ap.vn đã phục vụ commit `09f2bd546ea686bc187c2e0d06bc8a7005c14190` với 50 công cụ VI/EN trước đợt phát hành 52 công cụ. Archive Git có SHA256 `67147639ed06f20d91c06dd3f0c8c108f965a96be8722ec9eb8b0913e82559e0`. [Commit ứng dụng](https://github.com/anhtruc1803/checkall/commit/09f2bd546ea686bc187c2e0d06bc8a7005c14190)

Bản ghép tạo 128 trang, đạt 36/36 E2E local cho hai công cụ trên Chromium, Firefox, WebKit và Chromium mobile. Test xác minh đủ 31 bài, ngón gõ, khuyến nghị lỗi dấu, lịch sử lưu theo thao tác, mô phỏng bộ gõ, nhấp sớm, trung vị và tạm dừng. Kiểm tra accessibility dùng axe ở hai theme và reflow ở viewport 320 px với chữ 200%. Trước lúc chuyển, CI Linux đạt typecheck, lint, quét secret, 585 unit test trên 45 file, build và Docker smoke. Bộ E2E toàn site hoàn tất sau khi chuyển với 546 ca đạt, gồm 24 ca B06 và 12 ca C08. Sáu ca native Permissions Policy được bỏ qua theo khả năng của Firefox/WebKit. [CI Linux](https://github.com/anhtruc1803/checkall/actions/runs/45580508013)

Lighthouse so sánh `65d6eea` với `09f2bd5` trên Linux, tổng 24 lượt gồm ba lượt mobile cho mỗi trang trên mỗi bản. Mỗi lượt dùng profile Chromium mới, có xác minh trang và không có script bên ngoài. Median Accessibility, Best Practices và SEO đều đạt 100 trên bốn trang ở cả hai bản. [JSON và báo cáo Lighthouse](https://github.com/anhtruc1803/checkall/actions/runs/45580566712)

| Trang | Performance trước → sau | FCP và LCP sau (ms) | TBT trước → sau (ms) | CLS sau | JavaScript trước → sau (byte) |
| --- | ---: | ---: | ---: | ---: | ---: |
| Luyện gõ VI | 100 → 100 | 1.063 | 52 → 57 | 0,00025 | 220.217 → 224.344 |
| Luyện gõ EN | 100 → 100 | 1.061 | 51,5 → 52 | 0,00050 | 220.217 → 224.344 |
| Phản xạ VI | 99 → 99 | 1.061 | 107 → 106 | 0,00104 | 213.279 → 213.292 |
| Phản xạ EN | 99 → 99 | 1.060 | 103 → 102 | 0,00135 | 213.279 → 213.292 |

Ứng viên Docker trên VPS chạy cô lập và vượt qua healthcheck, restart và shutdown SIGTERM với exit 143. Release live trỏ đến `/opt/device-lab/releases/typing-drills-09f2bd5`, image `device-lab:typing-drills-09f2bd5-20261125`, ID `sha256:163aaed82d912cd3ca6835e44f311eb78378ffb3fb121e292900feeb10f06ca1`. Container healthy, chạy user `nextjs`, read-only, giới hạn 768 MiB và 256 PID. Cổng Node chỉ dùng mạng nội bộ. Nginx đổi marker và reload qua kiểm tra cấu hình. Giữ release `mouse-reaction-65d6eea` và `shared/nginx.conf.before-typing-drills-09f2bd5` để khôi phục.

Origin đạt 100 trang công cụ với canonical, hreflang, CSP và Permissions Policy. Public đạt healthcheck, sitemap 122 URL và kiểm tra các header trên bốn trang B06/C08. Cả 24 lượt smoke public trả mã `09f2bd5`, xác minh danh sách 50 công cụ, hướng dẫn hai bàn tay, đủ 31 bài, gợi ý lỗi dấu và bài phản xạ năm lượt trên cả hai ngôn ngữ. Sau smoke ghi nhận 0 lỗi ứng dụng, 0 lỗi Nginx và Certbot timer active. [Luyện gõ VI](https://a.ap.vn/vi/keyboard/vietnamese-typing) · [Luyện gõ EN](https://a.ap.vn/en/keyboard/vietnamese-typing) · [Phản xạ VI](https://a.ap.vn/vi/mouse/reaction) · [Phản xạ EN](https://a.ap.vn/en/mouse/reaction)

## Phát hành Kiểm tra phản xạ nhấp chuột — 25/11/2026

a.ap.vn đã phục vụ commit `65d6eea64bd5fad163b87ff9d5d800d3d2dd65f7` trước khi phát hành bản 31 bài luyện gõ. C08 cung cấp bài phản xạ năm lượt hợp lệ, đếm nhấp sớm, tạm dừng khi mất focus và xử lý dữ liệu trong trang. Archive Git có SHA256 `6344feebc605c31d38e86da8dd101fc1381da28a85177bc399dc90f902f45759`. [Commit ứng dụng](https://github.com/anhtruc1803/checkall/commit/65d6eea64bd5fad163b87ff9d5d800d3d2dd65f7)

CI Linux trên đúng commit đạt typecheck, lint, quét secret, 583 unit test, build 128 trang, 542 E2E và Docker smoke. Sáu ca native Permissions Policy được bỏ qua theo khả năng của Firefox/WebKit. C08 đạt 12/12 trên Chromium, Firefox, WebKit và Chromium mobile. Đã kiểm tra đủ năm lượt, nhấp sớm và giữ nút qua tín hiệu, tạm dừng, trung vị, bố cục 320 px với chữ 200% và axe sáng/tối. Kiểm thử thời gian sử dụng đồng hồ mô phỏng của Playwright. [CI Linux](https://github.com/anhtruc1803/checkall/actions/runs/45564171370)

Lighthouse mobile đo trước chuyển với 12 lượt Chromium sạch, ba lượt mỗi trang. Trang chủ VI và danh mục Chuột VI đạt median Performance 100. Danh mục Chuột đạt Accessibility 98 do thứ tự heading H1 xuống H3, cấu trúc đã xuất hiện ở bản public trước. [Lighthouse và số liệu từng lượt](https://github.com/anhtruc1803/checkall/actions/runs/45564205951)

| Trang phản xạ | Performance | Accessibility | FCP / LCP | TBT | CLS |
| --- | ---: | ---: | ---: | ---: | ---: |
| VI | 99 | 100 | 1.061 ms | 110 ms | 0,00104 |
| EN | 99 | 100 | 1.060 ms | 107 ms | 0,00135 |

Ứng viên Docker trên VPS chạy cô lập và đạt health, restart và shutdown SIGTERM exit 143. Khi chuyển, release trỏ tới `/opt/device-lab/releases/mouse-reaction-65d6eea`, image `device-lab:mouse-reaction-65d6eea-20261125`, ID `sha256:d220f1e2228f6899ba6fac233369047f3e4f35bd5c3da42969df85ae94d456e7`. Container healthy, non-root, read-only và Node chỉ dùng mạng nội bộ. Giữ release `typing-course-844cf4c` và `shared/nginx.conf.before-mouse-reaction-65d6eea` để khôi phục. Nginx kiểm tra cú pháp và reload thành công.

Origin xác minh 100 trang công cụ VI/EN, gồm 98 trang trước đó. Public xác minh health, sitemap 122 URL, CSP và Permissions Policy trên C08. 24/24 lượt smoke public đạt và trả đúng mã release, gồm danh mục 50 công cụ và luồng phản xạ VI/EN trên bốn cấu hình trình duyệt. Snapshot sau smoke có 0 lỗi ứng dụng, 0 lỗi Nginx và Certbot timer active. [Trang VI](https://a.ap.vn/vi/mouse/reaction) · [Trang EN](https://a.ap.vn/en/mouse/reaction)

## Phát hành Lộ trình luyện gõ tiếng Việt — 25/11/2026

a.ap.vn đã phục vụ commit `844cf4c49c1e8b48232bd2176a1558bb577d9513` với 49 công cụ VI/EN trước khi phát hành C08. B06 có chín bài luyện theo ba mức, sơ đồ QWERTY chỉ ngón và lịch sử WPM, độ chính xác qua các lượt 60 giây. Tóm tắt kết quả được lưu cục bộ theo thao tác của người dùng. Archive Git có SHA256 `89cd37da01a8ed0679b0d0830f065a8fefa6e9539b2db05aacbd92e680b444a0`. [Commit ứng dụng](https://github.com/anhtruc1803/checkall/commit/844cf4c49c1e8b48232bd2176a1558bb577d9513)

CI Linux trên đúng commit đạt typecheck, lint, quét secret, build 126 trang, 583 unit test, 530 E2E và Docker smoke. Sáu ca kiểm tra native Permissions Policy được bỏ qua theo khả năng của Firefox/WebKit. Nhóm B06 có 20/20 ca đạt trên Chromium, Firefox, WebKit và Chromium mobile, gồm mô phỏng EVKey, lựa chọn bài, kiểm tra axe, lưu và xóa lịch sử. [CI Linux](https://github.com/anhtruc1803/checkall/actions/runs/45543164579)

Trước khi chuyển website, Lighthouse mobile dùng Chromium profile mới cho từng lượt, đo 24 lượt sạch trên hai commit, bốn trang mỗi commit, ba lượt mỗi trang. Median Performance ở `/vi` tăng từ 99 lên 100, ba trang còn lại giữ 100. Median Accessibility, Best Practices và SEO đạt 100 ở cả bốn trang trên bản mới. [Lighthouse và số liệu từng lượt](https://github.com/anhtruc1803/checkall/actions/runs/45543182395)

| Trang luyện gõ | Performance trước → sau | LCP trước → sau | TBT trước → sau | CLS sau |
| --- | ---: | ---: | ---: | ---: |
| VI | 100 → 100 | 1.061 → 1.060 ms | 47 → 51 ms | 0,00025 |
| EN | 100 → 100 | 1.062 → 1.061 ms | 51 → 51 ms | 0,00050 |

Median JavaScript trên mỗi trang luyện gõ tăng từ 214.617 lên 219.885 byte, CSS tăng từ 21.224 lên 22.331 byte và font giữ 80.003 byte.

Ứng viên Docker trên VPS chạy cô lập, healthy, non-root, read-only và không publish cổng Node. Ứng viên qua restart và shutdown SIGTERM với exit 143. Release live trỏ tới `/opt/device-lab/releases/typing-course-844cf4c` với image `device-lab:typing-course-844cf4c-20261125`, ID `sha256:12a0eec1e5506529b996585f8bd5419fa74cc6e8d55876e967e2a26932cd6231`. Giữ bản `typing-b4f21ae` và `shared/nginx.conf.before-typing-course-844cf4c` để khôi phục. Cấu hình Nginx qua kiểm tra cú pháp và reload.

Sau chuyển, origin xác minh 98 trang công cụ VI/EN. Kiểm tra public xác minh sitemap 120 URL, healthcheck, CSP và Permissions Policy trên hai trang B06. Cả 24 lượt smoke trên Chromium, Firefox, WebKit và Chromium mobile đều đạt. Các lượt B06 kiểm tra đủ chín bài, gợi ý ngón, lưu tự nguyện, đổi VI/EN, đổi biểu đồ và tải lại lịch sử. Snapshot sau smoke có 0 lỗi app, 0 lỗi Nginx và Certbot timer active. [Trang VI](https://a.ap.vn/vi/keyboard/vietnamese-typing) · [Trang EN](https://a.ap.vn/en/keyboard/vietnamese-typing)

## Phát hành Tốc độ gõ tiếng Việt — 25/11/2026

Ứng dụng trên a.ap.vn đã phục vụ commit `b4f21ae81709062d252f77f223d8a8e12584b634` trước đợt phát hành Lộ trình luyện gõ. Bản này có 49 công cụ, gồm 48 công cụ đã phát hành và B06 với VI/EN. Archive từ Git có SHA256 `abcbcddff9c4f1c39805d70d144ebf25a0c4be8b2a6f52329fb68e7bf69377b5`. [Commit ứng dụng](https://github.com/anhtruc1803/checkall/commit/b4f21ae81709062d252f77f223d8a8e12584b634)

CI Linux trên đúng commit đạt typecheck, lint, quét secret, 580 unit test trên 44 file, build 126 trang, 522 E2E và Docker smoke. Sáu E2E được bỏ qua do Firefox/WebKit thiếu khả năng kiểm tra native Permissions Policy cho microphone, camera và gamepad. B06 đạt 12/12, gồm bộ đếm, mô phỏng EVKey, màn hình 320 px với chữ 200% và axe ở cả hai theme. [CI Linux](https://github.com/anhtruc1803/checkall/actions/runs/45536762126)

Lighthouse mobile trên ứng viên Linux hoàn tất trước khi chuyển website, với Chromium profile mới cho mỗi lượt và ba mẫu sạch cho mỗi trang. Median Performance lần lượt đạt 100 cho `/vi`, 99 cho `/en`, 100 cho `/vi/keyboard`, 100 cho `/en/utilities`, 100 cho `/vi/keyboard/events` và 99 cho `/en/camera/preview`. Danh mục Bàn phím đạt Accessibility 98 do cấu trúc heading chuyển từ H1 xuống H3, cũng quan sát được trên bản public `5c5cc2c` trước khi chuyển. [Lighthouse và báo cáo từng lượt](https://github.com/anhtruc1803/checkall/actions/runs/45536782352)

| B06 | Performance | Accessibility | FCP / LCP | TBT | CLS |
| --- | ---: | ---: | ---: | ---: | ---: |
| VI | 100 | 100 | 1.064 ms | 57 ms | 0,00025 |
| EN | 100 | 100 | 1.061 ms | 55 ms | 0,00050 |

Trên VPS, ứng viên Docker chạy cô lập, healthy, user `nextjs`, read-only và không publish cổng Node. Restart và SIGTERM đạt, exit 143. Release live trỏ tới `/opt/device-lab/releases/typing-b4f21ae`, image `device-lab:typing-b4f21ae-20261125` với ID `sha256:d1f021ba9a315a46bf2ed8f7525d61497b86860a246b8b720470965986a07527`. Giữ bản `visual-5c5cc2c` và `shared/nginx.conf.before-typing-b4f21ae` để khôi phục. Nginx qua kiểm tra cấu hình và reload với marker mới.

Origin đạt 98 route công cụ, gồm 96 route cũ và hai route B06, có đúng tiêu đề, canonical, hreflang, CSP và Permissions Policy. Website public trả mã release đúng cho 24/24 lượt smoke trên Chromium, Firefox, WebKit và Chromium mobile. Đã kiểm tra danh sách 49 công cụ ở hai trang chủ, luồng luyện tự do VI/EN, health và sitemap 120 URL. Snapshot sau smoke có 0 lỗi app, 0 lỗi Nginx và Certbot timer active. Kiểm tra EVKey trong đợt phát hành dùng mô phỏng trên trình duyệt. [Trang VI](https://a.ap.vn/vi/keyboard/vietnamese-typing) · [Trang EN](https://a.ap.vn/en/keyboard/vietnamese-typing)

## Phát hành giao diện 48 công cụ — 23/11/2026

Website đã phục vụ source ứng dụng `5c5cc2ce37dd97ff467b4c3d62e799900e87bfaf` trước đợt phát hành B06. Bản này gồm trang chủ, điều hướng, Workbench, Keyboard Event Inspector, danh mục Tiện ích và hình minh họa 48 công cụ. Archive từ `git archive` có SHA256 `7482aa3708ee61c91fe14fb9df6180ca7103fcfd50a16678c85cfaf0c03a5eb`. [Commit ứng dụng](https://github.com/anhtruc1803/checkall/commit/5c5cc2ce37dd97ff467b4c3d62e799900e87bfaf)

CI trên `ca618e4` kiểm tra cùng mã ứng dụng. Typecheck, lint, quét secret, 576 unit, 124 trang build và Docker smoke đạt. E2E có 510 bài đạt, 6 skip do native policy, 0 fail và 0 flaky. Lượt trước có một ca Polling Rate đưa chuột xuống dưới viewport mobile. `ca618e4` cuộn vùng đo vào viewport trước thao tác và giữ nguyên kiểm tra đo, cảnh báo và Reset. Lượt chạy lại local của ca này đạt 12/12. [CI Linux](https://github.com/anhtruc1803/checkall/actions/runs/45138631487)

Lighthouse mobile trước chuyển đo 36 mẫu sạch trên CI, gồm hai bản × sáu trang × ba lượt. Median trước → sau lần lượt là `/vi` 99 → 98, `/en` 100 → 98, `/vi/screen` 100 → 100, `/en/utilities` 100 → 100, `/vi/keyboard/events` 100 → 100 và `/en/camera/preview` 99 → 99. `9cea69d` bổ sung xác minh marker trang danh mục sau khi lượt đầu dừng ở route đó. [Bằng chứng Lighthouse](https://github.com/anhtruc1803/checkall/actions/runs/45134272393)

VPS chuyển `/opt/device-lab/current` sang `releases/visual-5c5cc2c`, image `device-lab:visual-5c5cc2c-20261123`, ID `sha256:799a8e75be874fafd2a715c814a11f5b8bbaa7906abd8ac3b80395aac0147835`. Ứng viên chạy network none, healthy, non-root, read-only, thử restart và shutdown SIGTERM exit 143. Runtime live healthy, giới hạn 768 MiB và 256 PID, Node không publish. Nginx reload sau khi cập nhật marker release và giữ inode bind mount. Image và release trước cùng `shared/nginx.conf.before-visual-5c5cc2c` được giữ để khôi phục. DNS và proxy do người dùng quản lý.

Origin đã xác minh 48 công cụ, hình minh họa trên 96 route VI/EN, canonical, hreflang, CSP, Permissions Policy và sitemap 118 URL. Public đạt 24/24 lượt trình duyệt có header release mới trên Chromium, Firefox, WebKit và Chromium mobile. Trước chuyển, một probe HTTP raw gặp trang Bot Detection còn Chromium mở được website. Snapshot sau smoke ghi nhận 0 lỗi Nginx và 0 lỗi app. [Trang chủ](https://a.ap.vn/vi) · [Màn hình](https://a.ap.vn/vi/screen)

## Đã chuyển sang a.ap.vn — 23/11/2026

Website [VI](https://a.ap.vn/vi)/[EN](https://a.ap.vn/en), 48 công cụ, source **6c8252b3a53574cd9283101f0a95219fb3b85a41**. Build image với SITE_URL mới; canonical/hreflang/sitemap 118/robots và96 route public đạt. Chỉ đổi SITE_URL/RELEASE_TAG trong env quyền 600. Image **device-lab:domain-a-ap-6c8252b-20261123**, ID **sha256:23dac97dd884317964b8fd46df7ab0c04d7511709425c4dd6d790675a0900dba**, current→`/opt/device-lab/releases/domain-a-ap-6c8252b`. Giữ release/image `890aa52` và backup Nginx để rollback; không prune/reboot.

Nginx old host 308→`https://a.ap.vn$request_uri`, giữ chứng chỉ cũ và ACME. Proxy mới tự HTTP→HTTPS301; origin 308. Chứng chỉ a.ap.vn đến 21/02/2027; origin và 3 proxy IP TLS/release/redirect đạt, ACME cả 2 hostname ×3 IP đạt sau chuyển, token QA đã dọn; timer active, chưa chạy renewal dry-run. Không sửa DNS/dashboard proxy, chưa xác minh chế độ TLS proxy→origin trong dashboard. CSP public96/96 có header.

Template `deploy/nginx.a.ap.vn.conf.template` khớp cấu hình VPS sau thay đúng marker SHA bảy ký tự. Đã nginx -t/reload giữ inode bind mount; locations/Compose override giữ nguyên. Sửa lỗi503 đã tái hiện bằng cách tách bucket điều hướng 20 r/s, burst 60, RSC và static mỗi 100 r/s, burst 200; không bỏ giới hạn hoặc giảm test. Full smoke cuối84/84 đạt. Runtime healthy/nextjs/read-only, Node không publish, 768 MiB/256 PID/cap-drop ALL/no-new-privileges. SSH đã đóng.

Gate CI 466/6 skip, Docker/candidate và Lighthouse public median 97–99 đạt; xem [báo cáo](DOMAIN-MIGRATION.md), [QA JSON](qa/domain-migration-2026-11-23.json) để đọc log snapshot, các lượt lỗi và các mục manual còn mở. localStorage/lịch sử/quyền không tự chuyển origin. **Final Acceptance tổng thể vẫn mở.** Các mục dưới giữ bằng chứng lịch sử.

## Tiện ích Milestone 3 đã triển khai — 20/11/2026

Source **890aa52d9af73d1d36fd96b79d941adcb20296ed**, [CI sạch](https://github.com/anhtruc1803/checkall/actions/runs/44663888110), [Lighthouse trước chuyển](https://github.com/anhtruc1803/checkall/actions/runs/44663904488) và [Lighthouse public](https://github.com/anhtruc1803/checkall/actions/runs/44668621145). Đã triển khai **U07 Đổi đơn vị** và **U08 Tính ngày** sau khi người dùng duyệt local: **48 công cụ VI/EN**, giữ nguyên metadata/route/engine/copy của **46 công cụ trước**; **96 route công cụ**, sitemap **118 URL**. Không sửa mã ứng dụng/tests/scripts sau bản đã duyệt; không thêm dependency hoặc viết lại kiến trúc.

Typecheck/lint/secret scan đạt, **575 unit/integration/43 file**, build **124 trang**. Full CI sạch **466 E2E đạt/6 native policy skip**, không fail/flaky/global error; hai công cụ mới **32/32**, văn bản M2 **32/32**, số M1 **24/24**. Chromium/mobile mỗi 118 đạt; Firefox/WebKit mỗi 115 đạt/3 skip. Backend audio ảo qua smoke cả ba engine, không phải phần cứng thật hoặc Safari.

Trước chuyển đủ **60 mẫu sạch/20 trang × 3**, median mobile **98–100**; sau chuyển đủ **60 mẫu sạch/20 trang × 3**, median **96–99**. Median Accessibility/Best Practices/SEO 100 trên mọi trang ở cả hai bộ. Đối chiếu source/path/pageVerified/clean của từng mẫu; đủ 120 mẫu, FCP/LCP/TBT/CLS và byte JS/font/ảnh trong [QA phát hành](qa/deployment-utilities-milestone3-2026-11-20.json). Không lấy điểm Windows 76 có injection làm baseline hoặc nhận chênh lệch lab/public là thay đổi do code.

Docker CI đạt build/health/Nginx/**52 route smoke VI/EN** trước/sau restart/stop-start, Node private, SIGTERM 143/không OOM/Error. Candidate VPS network none, non-root/read-only, 768 MiB/256 PID: đủ **96 route**, sitemap 118 trước/sau restart/stop-start và exit 143; đã dọn candidate. Chỉ sau khi đọc đủ CI/Lighthouse/candidate và sinh gate đúng source mới chuyển website.

Public HTTP→HTTPS308, H1/canonical/release/policy và đủ **96 route** (92 cũ + 4 mới), 48 card, sitemap 118 đạt. **84/84 public smoke** trên Chromium/Firefox/WebKit/mobile, mỗi cấu hình 21 bài, không fail/skip/flaky/global error; gồm tiện ích số/văn bản/đơn vị/ngày, VI/EN, clipboard fixture, theme/reflow/WCAG và EVKey/dd. Đây là subset chức năng trên Windows hiện có; kiểm tra không-upload của full suite được xác minh riêng trong CI sạch. Public Lighthouse đo sau smoke để không có tải QA đồng thời.

VPS current→`/opt/device-lab/releases/890aa52`, image **device-lab:staging-890aa52-20261120**, ID **sha256:9c28cf062a63c875d120cbe4eefc2c8c4549b3c408bd93663d4b2df44cca3de1**, archive Git tracked SHA256 **f52d1bd5429d7c59b6c4d1a3f1a9994162959311ac3f223cc543ff7ecb3c5a54**; không mang .env/secret/cache trong archive/image. Runtime Node.js v24.22.3, healthy/nextjs/read-only, Node 3000 không publish, 768 MiB/256 PID/cap-drop ALL/no-new-privileges, restart unless-stopped.

Giữ release/image `142f807` và backup `/opt/device-lab/shared/nginx.conf.before-text-m3-20261120` để rollback. Nginx chỉ đổi release marker và reload, giữ inode bind mount; đối chiếu backup xác minh routing/policy/quyền và Compose override không đổi. Không sửa DNS/proxy, prune/reboot hoặc chạy renewal mới. Chuyển thành công; không cố gây lỗi production để diễn tập rollback. Phiên SSH đã đóng.

Snapshot runtime `2026-11-20T03:49:37Z`: app tail 80 dòng có **0 error**; Nginx từ app start có **3 rate-limit**, **0 lỗi upstream**, **0 lỗi khác**. Không nới rate limit để lấy pass; Certbot timer active. Chi tiết gate/image/lifecycle/log ở [QA phát hành](qa/deployment-utilities-milestone3-2026-11-20.json).

**Đã hoàn thành và xác minh:** phần mềm CI sạch, giữ 46 công cụ cũ, Docker CI/candidate, public HTTP/UI và median mobile ≥90 trên 20 trang đại diện. **Đã triển khai nhưng chưa xác minh đầy đủ:** clipboard quyền hệ thống, screen reader, date picker/bàn phím số/nhập âm/bộ gõ trên điện thoại thật; rollback khi production lỗi chưa diễn tập cố ý. **Chưa hoàn thành:** 6 native policy skip, hai moderate dev tooling glob/minimatch, TLS proxy→origin trong dashboard/field data và các mục manual của nền tảng. CSP có tại app/origin nhưng public chỉ 0/96 route có header; proxy do người dùng quản lý, không tự sửa. **Không thể kiểm chứng lượt này:** Safari/phần cứng thật và mọi phiên bản EVKey; chế độ TLS trong dashboard proxy. Không coi fixture/WebKit automation là thiết bị/Safari thật. **Các gate phát hành phần mềm đạt; Final Acceptance tổng thể vẫn mở.**

[Nghiệm thu M3](ACCEPTANCE-UTILITIES-MILESTONE-3.md). Các phần dưới là lịch sử, không phải source đang phục vụ.

## Lịch sử trước phát hành: Candidate local tiện ích Milestone 3 — 20/11/2026

Chỉ làm local để người dùng duyệt: U07 Đổi đơn vị, U08 Tính ngày; tổng 48 công cụ VI/EN, giữ 46 công cụ trước. Website public vẫn M2 source `142f807`; chưa commit/push, chạy CI từ xa, SSH, build image VPS hoặc thay DNS/proxy/container. Không lấy Docker/CI/Lighthouse M2 bên dưới làm xác minh candidate M3.

Máy local không có lệnh Docker; WSL không khởi động được do service/thiết bị chưa bật. Chưa kiểm thử Docker M3. `scripts/smoke-http.mjs` mở rộng thành health +52 route VI/EN, gồm bốn route mới và kiểm tra policy; script đạt với production server local. Quy trình Docker/Linux hiện có vẫn bắt buộc trước phát hành sau khi được duyệt: build image, Compose health/Nginx/policy, Node private, logs, restart và shutdown; không giảm smoke hoặc bỏ browser.

## Lịch sử phát hành tiện ích Milestone 2 — 19/11/2026

Báo cáo hoàn thiện và kiểm tra lại HTTP ngày **20/11/2026**; số liệu CI, Lighthouse và snapshot Docker/runtime bên dưới thuộc đợt phát hành **19/11/2026**. Kết luận và phân loại chi tiết: [Nghiệm thu Milestone 2](ACCEPTANCE-UTILITIES-MILESTONE-2.md).

Source **142f807dbb87374452acb65a8be6e2052caa5367**, [CI sạch](https://github.com/anhtruc1803/checkall/actions/runs/44492926836), [Lighthouse trước chuyển](https://github.com/anhtruc1803/checkall/actions/runs/44493548246) và [Lighthouse public](https://github.com/anhtruc1803/checkall/actions/runs/44498282182). Giữ nguyên 42 công cụ trước (40 thiết bị + U01/U02), thêm U03–U06: **46 công cụ VI/EN**, **92 route công cụ**, sitemap **114 URL**. Mã ứng dụng, tests và scripts không đổi từ bản người dùng đã duyệt; các commit sau chỉ chuẩn hóa CI/tài liệu.

Typecheck/lint/secret scan đạt, **494 unit/41 file**, production build **120 trang**; full E2E **434 đạt/6 native policy skip**, không fail/flaky/global error, 1.034.526,065 ms. Chromium/mobile mỗi 110 đạt; Firefox/WebKit mỗi 107 đạt/3 skip. Nhóm văn bản **32/32**, tiện ích số **24/24** sạch. Backend audio ảo qua smoke cả ba engine; không chứng nhận phần cứng thật hoặc Safari.

Trước chuyển đủ **48 mẫu sạch/16 trang × 3**, median mobile **99–100**; sau chuyển đủ **48 mẫu sạch/16 trang × 3**, median **95–98**. Cả hai bộ có median Accessibility/Best Practices/SEO 100 trên mọi trang. Kiểm tra source/path/pageVerified/clean của từng mẫu; không chỉ dựa job success. Giữ toàn bộ 96 sample và median FCP/LCP/TBT/CLS/JS/font/ảnh trong [QA phát hành](qa/deployment-utilities-milestone2-2026-11-19.json). Không lấy mẫu Windows bị Kaspersky chèn hoặc dữ liệu M1 làm baseline tăng điểm M2.

VPS current→`/opt/device-lab/releases/142f807`, image **device-lab:staging-142f807-20261119**, ID **sha256:d75f3fd8a673b27311c3e9f585b5a38a2c2ead7190d7379715e337628124ec10**. Archive Git tracked SHA256 **797d67bdf02804fa4489886396852ba0fefe52689cf52111455861bf004a7571**, không mang .env/secret/cache. Candidate thử network none/non-root/read-only, đủ 92 route/sitemap 114 trước/sau restart/stop-start, SIGTERM 143/không OOM/Error, Node không public. Chỉ sau gate CI/Lighthouse/candidate đạt mới chuyển ứng dụng. Runtime Node.js v24.22.3, healthy/nextjs/read-only, 768 MiB/256 PID/cap-drop ALL/no-new-privileges.

Giữ `/opt/device-lab/releases/7e3dd0b`, image `device-lab:staging-7e3dd0b-20261119` và backup `/opt/device-lab/shared/nginx.conf.before-text-m2-20261119` để rollback. Nginx chỉ đổi release marker trong file hiện có rồi reload; .env ở host chỉ đổi RELEASE_TAG, không đổi giá trị khác. Không sửa DNS/proxy/routing/policy/quyền/Compose override, không prune/reboot hoặc chạy renewal mới. Chuyển thành công; nhánh rollback có sẵn nhưng không cố gây lỗi trên production để diễn tập.

Public HTTP→HTTPS308, H1/canonical/release/policy và toàn bộ 92 route (84 cũ + 8 mới) đạt. **56/56 public smoke** trên Chromium/Firefox/WebKit/mobile, không fail/skip/flaky/global error; gồm VI/EN, chữ/số, ngôn ngữ văn bản độc lập UI, clipboard/IME fixture, theme/reflow/WCAG và EVKey/dd. Đây là subset chức năng Windows hiện có, không phải full privacy sạch trên public; full privacy đã xác minh riêng trong CI.

Log Nginx từ app start 15 bản ghi rate-limit và 0 lỗi upstream, app tail 80 dòng 0 error; không nới rate limit; Certbot timer active. Origin TLS dùng xác minh certificate bình thường, không --insecure; origin app có CSP, proxy public vẫn bỏ header. Không nhận đã xác minh chế độ TLS proxy→origin trong bảng điều khiển. Phiên SSH kết thúc; proof/gates/runtime/source/sample ở [QA phát hành](qa/deployment-utilities-milestone2-2026-11-19.json).

**Đã hoàn thành và xác minh:** phần mềm qua CI, Docker CI/candidate, public HTTP/UI, median mobile ≥90 trên bộ đại diện. **Đã triển khai nhưng chưa xác minh đầy đủ:** clipboard/bộ gõ/mobile/screen reader thật, rollback khi lỗi production chưa diễn tập cố ý. **Chưa hoàn thành:** 6 native policy skips, 2 moderate dev tooling glob/minimatch, CSP public còn bị proxy bỏ (0/92 route có header), TLS proxy→origin/field data. **Không thể kiểm chứng lượt này:** Safari thật/phần cứng/mọi phiên bản EVKey. Không đồng nhất WebKit automation với Safari thật, fixture/backend ảo với thiết bị thật. Người dùng quản lý proxy; không tự sửa. **Final Acceptance tổng thể vẫn mở.**

Các phần dưới là lịch sử, không phải bản đang phục vụ.

## Lịch sử trước phát hành: Milestone 2 candidate local, chưa phát hành 19/11/2026

Đợt này chỉ chuẩn bị local để người dùng duyệt: bốn tiện ích văn bản U03–U06, tổng 46 công cụ. Preview production ở `http://127.0.0.1:3100/vi/utilities`; bind loopback, không mở Node ra mạng. Build cuối 120 trang, BUILD_ID `c-NDmO-s7fw5rZXNdGwtV`. HTTP smoke health +48 route VI/EN đạt; script dùng trong Docker CI đã thêm cả tám route văn bản mới và giữ phạm vi quyền thiết bị hiện có.

**Chưa commit/push, chạy CI từ xa, SSH hoặc cập nhật website trong milestone này.** Website vẫn bản Milestone 1 source `7e3dd0b`; lịch sử phát hành phía dưới không phải QA của candidate mới. Không thay DNS/proxy, Docker/Nginx production hoặc hạ tầng thật.

Máy local thiếu Docker CLI/Engine: chưa build image/Compose/healthcheck/Nginx/restart/shutdown cho source M2. CI Ubuntu hiện có job Docker smoke, nhưng chưa được chạy cho candidate. Khi người dùng duyệt và yêu cầu phát hành, chạy môi trường Linux sạch với `pnpm install --frozen-lockfile`, typecheck/lint/unit/build, Playwright đủ bốn project và `bash scripts/docker-smoke.sh`. Giữ nguyên assertions privacy/policy; không lọc request phần mềm bảo mật để làm test đạt. Docker smoke phải qua trước/sau restart/stop-start và xác minh Node không publish như script hiện có.

Trước chuyển website còn cần Lighthouse sạch ít nhất ba lượt/trang đại diện gồm VI/EN của bốn công cụ mới và trang cũ, kiểm tra median/mobile≥90 nếu khả thi. Local hiện bị Kaspersky chèn script nên không có median sạch. Kiểm tra metadata/policy/sitemap 114, giữ rollback release cũ và thử candidate tách biệt trước khi chuyển; kiểm tra lại sau chuyển. Không lấy kết quả CI/Lighthouse/Docker của M1 làm bằng chứng M2. Xem [đặc tả](UTILITIES-MILESTONE-2.md) và [TESTING](TESTING.md); Final Acceptance vẫn mở.

## Tiện ích Milestone 1 đang phục vụ — 19/11/2026

Source **7e3dd0b119ef9c59da69f3b244787b9f5a9c1d04**, [CI sạch](https://github.com/anhtruc1803/checkall/actions/runs/44445480650) success verify/Docker,460 unit,402 E2E đạt/6 native policy skip, build 112. Trước chuyển đã xem 36 lượt Lighthouse sạch median 99–100 trên 12 trang; candidate VPS kiểm tra84 route/sitemap 106 và restart/stop-start/exit143. Gates đạt mới thay app. Tag **device-lab:staging-7e3dd0b-20261119**, image **sha256:7f0e4bdbef741ab5964ce7e960b86f8936d6886f11e947da9d5bdd38c691cfbc**, current→/opt/device-lab/releases/7e3dd0b. Archive tracked SHA256 **77dd8e7531629400a15077d3ad44ed3516277591a6b573a47e1a52dc9241009a**, .env ở host chỉ đổi tag.

Giữ release/image 57a5de2 và `/opt/device-lab/shared/nginx.conf.before-utilities-20261119` để rollback. Chuyển thành công lần đầu; nhánh phục hồi tự động đã chuẩn bị nhưng không cố gây lỗi/diễn tập trên production. Nginx chỉ đổi marker/reload, giữ inode bind mount; đối chiếu backup xác minh không đổi routing/policy/DNS/proxy. Không prune/reboot hoặc chạy renewal mới. App nextjs/read-only/healthy/không OOM/Error, Node 3000 không public, Node.js 24.22.3, giới hạn768 MiB/256 PID/cap-drop ALL/no-new-privileges. Nginx từ app start không có error; app tail 80 dòng không có error, Certbot timer active.

Sau chuyển: HTTPS/canonical/84 route công cụ VI/EN/policy/sitemap 106 đạt, public 28/28 browser smoke, [Lighthouse public](https://github.com/anhtruc1803/checkall/actions/runs/44449524546)36 lượt sạch/12 trang × 3 median 97–99, median A/BP/SEO100. Dữ liệu đầy đủ và phân biệt lab/public ở [QA phát hành](qa/deployment-utilities-2026-11-19.json). Không nhận đã chạy full 408 trên VPS hoặc WebKit là Safari thật.

CSP được xác minh trực tiếp trong app, public VI/EN vẫn bị proxy bỏ; người dùng quản lý proxy nên không tự sửa. TLS proxy→origin, manual hardware/Safari/screen reader/field data,6 native policy skips và 2 moderate dev tooling còn mở. Không đóng Final Acceptance. Phiên SSH kết thúc. Các phần dưới là lịch sử, không phải source đang phục vụ.

## Bản EVKey và nội dung VI/EN đã triển khai — 16/11/2026

Source **57a5de29307418c9d060f50e7e1e527bb1626eba**, [CI 43804594079](https://github.com/anhtruc1803/checkall/actions/runs/43804594079) success verify/Docker. Typecheck/lint/secret scan, build 106 trang, 333 unit trên 35 file đạt; full **378 E2E đạt/6 skip**, không fail/flaky/global error, 774.698,232 ms. Không đổi assertion/retry hoặc nhận skip là xác minh quyền native. [Lighthouse lab 43804641819](https://github.com/anhtruc1803/checkall/actions/runs/43804641819) đủ 48 lượt sạch và [public 43807789325](https://github.com/anhtruc1803/checkall/actions/runs/43807789325) đủ 24 lượt sạch; tám trang, ba lượt/trang/nguồn.

Đang phục vụ [VI](https://nguyenanhtruc.io.vn/vi) và [EN](https://nguyenanhtruc.io.vn/en). Tag **device-lab:staging-57a5de2-20261116**, image **sha256:18ae5b5a3840fdc737f92334ba9cff9ee387cb03b7c8e0e1615cae4e9bc16131**, current→/opt/device-lab/releases/57a5de2. Archive tracked SHA256 **5c4750b26f3b654ba5801453a7b58fc33f34bd08b6155354985ee611a150f657** được kiểm trước giải nén; .env chỉ ở host. Giữ release/image 3191485 và backup /opt/device-lab/shared/nginx.conf.before-content-20261116-retry1.

Chỉ thay app và marker release trong Nginx, giữ inode file bind mount; không sửa routing/policy/DNS/proxy, prune/reboot hoặc chạy lại renewal dry-run. Lần chuyển đầu đã tự rollback vì header cũ còn xuất hiện ngay sau reload trong khi body đã mới; đã xác minh 3191485 healthy. Lần sau thêm chờ có giới hạn, vẫn yêu cầu header/body đúng, chuyển 57a5de2 thành công. Không coi đây là diễn tập mọi tình huống rollback.

Runtime healthy, user nextjs/read-only, Node không public, giới hạn 768 MiB/256 PID, cap drop ALL/no-new-privileges; OOMKilled=false/Error rỗng, log Nginx ghi 9 lần giới hạn tần suất trong khoảng chạy QA public, không nới rate limit để lấy pass. Certbot timer active; curl origin --resolve dùng xác minh TLS thông thường. Origin VI/EN có CSP, public vẫn thiếu; chế độ TLS proxy→origin chưa chứng minh, giữ quyền quản lý proxy của người dùng.

HTTP 308→HTTPS, public VI/EN/canonical/sitemap 100 URL và health+34 route/policy đạt. Public E2E đầu 31 pass/1 fail (kết nối WebKit); bài đó chạy riêng 3/3 đạt, không sửa code/assertion và không xóa failure đầu. Kết quả chi tiết tại [QA triển khai](qa/deployment-content-2026-11-16.json). Final Acceptance phần cứng/Safari/screen reader/bảo mật còn mở.

## Rà nội dung website — local 12/11/2026

Nguồn mới tinh gọn nội dung toàn bộ VI/EN, giữ đủ 40 công cụ và chế độ EVKey local. Chỉ production build ở http://127.0.0.1:3100; chưa commit/push/chạy CI từ xa, không cập nhật website hoặc sửa VPS/Docker/Nginx/DNS/proxy. Không dùng phản hồi người dùng chấp nhận UI trước làm yêu cầu triển khai hạ tầng.

Metadata, route, engine, permission và capability giữ nguyên qua đối chiếu AST. Lịch sử dùng tên công cụ thay ID, dữ liệu lưu cũ không đổi schema. Báo cáo kiểm thử/fingerprint bản này tách riêng tại qa/content-review-local-2026-11-12.json và CONTENT-REVIEW.md; các kết quả bên dưới là checkpoint trước. Cần kết quả môi trường sạch và các manual QA đang mở trước nghiệm thu rộng, không đóng Final Acceptance chỉ vì nội dung đã tinh gọn.

## Cảnh báo dd bổ sung — chỉ local 12/11/2026

Preview http://127.0.0.1:3100/vi/keyboard/tester và route EN đã được build lại cùng lưu ý dd → đ/lời nhắc thử D. Chỉ bind loopback; chưa commit/push, chạy CI từ xa hoặc cập nhật website. Không SSH, sửa VPS/Docker/Nginx/DNS/proxy. Kết quả và fingerprint source mới tại qa/keyboard-dd-warning-local-2026-11-12.json; số liệu 328 unit/48 E2E trong checkpoint phía dưới thuộc bản trước cảnh báo dd. Manual EVKey trên UI mới và Lighthouse sạch vẫn chưa xác nhận; không đóng Final Acceptance.

## EVKey keyup đang ở local — 12/11/2026

Chế độ mới B01 chưa được push GitHub hoặc triển khai website. Preview production build chỉ bind 127.0.0.1:3100 để người dùng review, không mở cổng public hay thay Docker/Nginx/DNS/proxy/VPS. Source còn trong working tree; fingerprint tại qa/keyboard-release-local-2026-11-12.json.

Build 106/unit 328/nhóm keyboard E2E 48 đạt, nhưng full E2E local có 9 failure liên quan Kaspersky/context Firefox và 18 skip; Lighthouse bị loại vì script chèn, chưa có median sạch. Không coi đây là full acceptance hoặc bằng chứng đủ mọi điều kiện cập nhật website. Khi có yêu cầu triển khai tiếp, cần xác minh lại trong môi trường sạch và manual EVKey UI mới. Các release/image/CI ở phần dưới là lịch sử đã bàn giao, không chứa chế độ tương thích local này.

## Bản sửa IME đang phục vụ — 11/11/2026

Source **3191485048bc024c00376db258f5b939b426e39a**. Image device-lab:staging-3191485-20261111, ID **sha256:9db253dfdf080fb1f4379351bdcc54bc0ced34c4702ea7716a1e7abd58370e55**. Current→/opt/device-lab/releases/3191485. Archive Git tracked kiểm SHA256 **0f3bb84858740f2d78211d410c23b81141039f56e905ac548d226b508d405d42**; .env chỉ trên host. Chuyển sau khi CI source đúng và Lighthouse lab đạt; kiểm đúng image/RELEASE_COMMIT trước thay.

Giữ release/image 4e26811 và backup /opt/device-lab/shared/nginx.conf.before-keyboard-ime-20261111. Chỉ recreate app, kiểm health, cập nhật release marker trong cùng inode của file Nginx, syntax/reload và TLS origin qua curl resolve loopback; xác nhận body có keyboard-input-help rồi mới chuyển symlink. Có trap phục hồi nếu activation thất bại; không nhận đây là diễn tập rollback đã chạy.

Kiểm lúc 09:20:21 UTC: healthy, OOM false/Error rỗng, user nextjs, read-only, capDrop ALL/no-new-privileges, memory 805306368 byte/PID 256. Node 3000 không publish; Nginx giữ 80/443, logs startup và nginx -t đạt, Certbot timer active. Public HTTP308→HTTPS, VI/EN/canonical/10 route bàn phím đủ giao diện mới, health+34 route/policy, sitemap 100 URL; public E2E24/24 pass. Không đổi DNS/proxy/dashboard, prune/reboot, không chạy lại renewal dry-run hoặc restart/shutdown VPS để thay bằng chứng Docker CI.

CSP public vẫn thiếu trên hai homepage ở 09:20:10 UTC; origin giữ cấu hình CSP. Proxy do người dùng quản lý, TLS proxy→origin chưa kiểm chứng. Không suy rộng origin TLS thành kiểm chứng chế độ của proxy. Thiết bị thật/Safari/manual và Final Acceptance còn mở.

[Lighthouse public 42994636551](https://github.com/anhtruc1803/checkall/actions/runs/42994636551): chín lượt sạch đúng source 3191485, median **95/96/95** cho /vi, /vi/keyboard/tester, /en/keyboard/events; mọi lượt 93–96, A/BP/SEO 100. Kết quả thật và giới hạn tại [QA JSON](qa/keyboard-input-method-2026-11-11.json).

## Lịch sử bản bàn phím 4e26811 — 11/11/2026

Source **4e26811527f5c05e1bbc0ef421597505e14d47fc**, tag `device-lab:staging-4e26811-20261111`, image VPS `sha256:8beca3e61a465ffd72bcf0921c880f9db284fb4ab9b8cfc01706e68d8100e458`. Current trỏ tới `/opt/device-lab/releases/4e26811`; giữ ca2344f và backup `/opt/device-lab/shared/nginx.conf.before-keyboard-20261111`. Hai image candidate 7b/db chưa đưa vào phục vụ; không nhận chúng là bản rollback đang dùng trước đó. Archive Git tracked kiểm SHA256 trước build, .env chỉ trên host; chuyển sau CI source 4e/lab đạt.

Ứng dụng healthy/read-only/user nextjs, OOM false/Error rỗng, Node 3000 không public, Nginx syntax/log startup đạt; Certbot timer active. Không đổi DNS/dashboard proxy, chỉ release marker origin/reload. Public VI/EN 200/đủ 10 route bàn phím có progress/diagram mới/canonical đúng, health+34 route/policy và sitemap 100 URL đạt; keyboard E2E 18/18 ba browser đạt, Lighthouse HTTPS 21 lượt sạch median 97/95/97/97/95/97/97. Đã xem UI Dark/Light/mobile từ domain; không coi WebKit là Safari thật.

Giữ release/image trước để có thể phục hồi, không prune/reboot hoặc chạy lại renewal dry-run/diễn tập rollback. CSP public vẫn thiếu trên VI/EN; người dùng tự quản lý proxy, TLS proxy→origin chưa kiểm chứng. Manual/hardware và Final Acceptance còn mở. Chi tiết QA/số đo tại KEYBOARD-IMPROVEMENTS.md/PERFORMANCE.md/qa/keyboard-2026-11-11.json; những trạng thái phía dưới là lịch sử.

## Lịch sử bản chọn công cụ theo vấn đề — 10/11/2026

Source **ca2344f2bfdc5ed65d324d480b663da6db3d5e53**, tag `device-lab:staging-ca2344f-20261110`, image VPS `sha256:3046844a77a6ef24435cdef1e4ab69aac630d5d634070ab5bfe2cc6aa186c8a1`. Current trỏ tới `/opt/device-lab/releases/ca2344f`; giữ source/image 882c4d9 và backup `/opt/device-lab/shared/nginx.conf.before-problems-20261110`. Archive Git tracked đối chiếu SHA256 trước build, .env chỉ ở host; chuyển sau CI/lab đạt. Không thay DNS/dashboard proxy, chỉ marker origin/reload Nginx.

App healthy/read-only/user nextjs, OOM false/Error rỗng; Node 3000 không public, Nginx syntax/log startup đạt, Certbot timer active. Public VI/EN 200 đúng source/có section mới, HTTP 308→HTTPS, canonical đúng/sitemap100 URL, health+34 route/policy đạt; sáu E2E public ba browser đạt. Lighthouse HTTPS đủ 21 lượt, median **98/99/99/99/99/98/98**, A/BP/SEO100. Chi tiết tại PERFORMANCE.md/qa/problems-2026-11-10.json.

Không prune/reboot hoặc chạy lại renewal dry-run/diễn tập rollback. CSP public vẫn thiếu tại smoke 2026-11-10T09:55:32.191Z; người dùng tự quản lý proxy, TLS proxy→origin chưa kiểm chứng. Manual/hardware/Safari và Final Acceptance còn mở. Những source và trạng thái phía dưới là lịch sử.

## Lịch sử bản bàn lab — 10/11/2026

Source **882c4d925e95d86672dd5b9469367335fe93c9d5**, tag `device-lab:staging-882c4d9-20261110`, image VPS `sha256:9de7c5069c43af6e9e6f5f19fd5975d12e68e0546d8c758c3bfcb90fc582aa44`. Current trỏ `/opt/device-lab/releases/882c4d9`; giữ source/image ad25dd1 và `/opt/device-lab/shared/nginx.conf.before-lab-20261110`. Archive Git tracked đã kiểm SHA256; không mang .env, cache hoặc credential từ máy phát triển. Chuyển sau khi [CI 42783852103](https://github.com/anhtruc1803/checkall/actions/runs/42783852103) success verify/Docker và cặp Lighthouse Linux trước/sau đạt.

App healthy, user nextjs/read-only, OOMKilled false/Error rỗng, Node 3000 private; Nginx syntax/startup đạt và Certbot timer active. Chỉ cập nhật marker release origin/reload, không đổi dashboard DNS/proxy. Sau chuyển: VI/EN 200 đúng source, HTTP 308→HTTPS, canonical/sitemap 100 URL đạt, health +34 route/policy đạt; sáu UI E2E public Chromium/Firefox/WebKit đạt, không skip/failure/flaky (76275,86 ms). Đã xem ảnh Dark/Light/mobile từ domain sau hydrate. Không nhận WebKit là Safari thực tế.

Không prune/reboot hoặc chạy lại renewal dry-run/diễn tập rollback. Public CSP vẫn thiếu lúc 16:07 Asia/Saigon, TLS proxy→origin chưa xác minh; người dùng tự quản lý proxy. [Lighthouse HTTPS 42788047041](https://github.com/anhtruc1803/checkall/actions/runs/42788047041) đủ 18 lượt sạch, median sáu trang đều 99/A-BP-SEO 100; số đo tại PERFORMANCE.md; các kết quả source ad25dd1 phía dưới là lịch sử. Final Acceptance còn manual/hardware/bảo mật đã nêu trong PROGRESS.md.

## Lịch sử bản Performance — 10/11/2026

Tại checkpoint trước bàn lab, source **ad25dd12fe10b5c88634d5befe7363a2261f5dfd**, tag `device-lab:staging-ad25dd1-20261110`, image VPS `sha256:c3df1dca7116c8435399dc79cbe9d31e87bed4c68dd9f7adcb7ecbcb90e5555e`. Current trỏ `/opt/device-lab/releases/ad25dd1`; giữ source/image 387c03f trước đó và backup `/opt/device-lab/shared/nginx.conf.before-perf-20261110`. Archive Git tracked đã kiểm SHA256 trước build, .env chỉ ở host. Đổi sau khi [CI 42775890687](https://github.com/anhtruc1803/checkall/actions/runs/42775890687) success; image build trước nhưng không đưa vào phục vụ khi hồi quy chưa đạt.

Ứng dụng healthy/OOMKilled false, Node 3000 chỉ nội bộ; Nginx publish 80/443, syntax/log startup và public health đạt. Chỉ cập nhật marker `X-Device-Lab-Release: ad25dd1` và reload; không chỉnh dashboard DNS/proxy. Smoke 34 route/policy và ba E2E UI public đạt, canonical/sitemap 100 URL/CSS đúng source. Lighthouse public [42778723274](https://github.com/anhtruc1803/checkall/actions/runs/42778723274) đủ 18 lượt sạch trên đúng release, median 95/98/97/97/96/97. Bộ so sánh lab cùng VM riêng đạt 99–100; không ghép hai môi trường để tính mức tăng.

Không mở thêm cổng, prune image, reboot hoặc diễn tập rollback trên VPS. Chứng chỉ/gia hạn theo lần triển khai trước; không nhận renewal dry-run đã chạy lại lần này. CSP public vẫn thiếu tại smoke 14:53 Asia/Saigon, TLS proxy→origin chưa xác minh; người dùng tự quản lý proxy. QA/phạm vi còn mở trong PROGRESS.md và PERFORMANCE.md; Performance đạt trên sáu trang đại diện, Final Acceptance tổng thể tiếp tục mở.

## Cập nhật giao diện staging ngày 10/11/2026

Bản UI trước đợt tối ưu Performance phục vụ [VI](https://nguyenanhtruc.io.vn/vi) và [EN](https://nguyenanhtruc.io.vn/en): source **387c03fdbbecb565239f3a32ce1bd957b705ce76**, tag `device-lab:staging-387c03f-20261110`, image VPS `sha256:80bd265e58e502158ff4042fb29dbeeedc8e06d6bd9575fff1b4e7ffcc8ea778`. Archive Git tracked files được đối chiếu SHA256 trước khi build. Chỉ chuyển ứng dụng sau [CI 42759176453](https://github.com/anhtruc1803/checkall/actions/runs/42759176453) success cả verify và Docker; không triển khai source UI thất bại trước đó.

Tại checkpoint UI, `/opt/device-lab/current` trỏ `/opt/device-lab/releases/387c03f`. Giữ `.env` trên host và cấu hình shared; app healthy/OOMKilled false, Node 3000 không publish. Nginx chỉ cập nhật header marker `X-Device-Lab-Release: 387c03f` và reload sau syntax check; không chỉnh dashboard tên miền/proxy. Bản config trước chuyển ở `/opt/device-lab/shared/nginx.conf.before-ui-20261110`; giữ source/image fca62c6 cũ. Script chuyển bản có nhánh phục hồi khi bước kiểm tra thất bại, nhưng không diễn tập rollback trên VPS trong lượt này. Không prune hoặc reboot host.

Sau chuyển bản: origin/public health đạt, app log khởi động không lỗi, HTTP 308 → HTTPS, VI/EN 200, HTML/CSS đúng release, canonical và sitemap 100 URL đạt; HTTP smoke 34 route/policy đạt, ba E2E UI public Chromium/Firefox/WebKit đạt. CI source này có 275 unit, 318 E2E đạt/6 skip native policy; Docker Linux CI 87 giây có restart/stop-start/SIGTERM 143 không OOM/Error. Kết quả CI không thay việc xác minh Safari/thiết bị thật. Certbot timer vẫn active; dry-run gia hạn được ghi ở lần triển khai đầu bên dưới, không tuyên bố chạy lại ở lần cập nhật UI.

**Còn mở:** CSP có ở origin nhưng response public vẫn thiếu tại 12:14 ngày 10/11/2026 (Asia/Saigon); người dùng tự quản lý proxy. Chế độ TLS proxy→origin, reboot host, rollback thực tế, Lighthouse mới và manual QA chưa nghiệm thu. Không thay hoặc nới Permissions-Policy để làm bài kiểm thử đạt. Chi tiết tại PROGRESS.md, UI-UX-REFRESH.md và qa/ui-ux-refresh.json; Final Acceptance tiếp tục mở.

## Lần triển khai đầu ngày 06/11/2026

Đã triển khai theo yêu cầu lên VPS, phục vụ [tiếng Việt](https://nguyenanhtruc.io.vn/vi) và [tiếng Anh](https://nguyenanhtruc.io.vn/en). Giữ proxy hiện có; người dùng tự quản lý cấu hình tên miền/proxy. Không chỉnh bảng điều khiển proxy trong lượt triển khai này. Các checkpoint trước đây ghi “chưa VPS” là lịch sử tại thời điểm milestone đó.

Source phát hành: fca62c61f192b0098e55e1e17e44534109982132; phần code ứng dụng giống source M6 76a71ce đã qua CI. Tag `device-lab:staging-fca62c6-20261106`; image ID tại VPS `sha256:98c6449904d5dd5522322d06e13a93120c7669acd78efbab3fa4397e70d4bd52` (không phải digest đã push registry). Source được chuyển bằng archive của các file Git tracked, không mang `.git`, `.env`, secret, cache hoặc node_modules từ máy phát triển.

Ubuntu 24.04, Docker Engine 29.9.3 và Compose 5.7.0. App chạy user không đặc quyền, filesystem read-only và network nội bộ; `3000/tcp` không có published port. Chỉ Nginx publish 80/443. Host 2 GB RAM có swap 2 GB; app giới hạn 768 MiB và 256 PID. Log container xoay vòng 10 MB × ba file. Docker được bật khi khởi động máy; không thay cấu hình SSH hoặc dịch vụ quản trị của nhà cung cấp.

Layout thực tế:

- `/opt/device-lab/releases/fca62c6`: source release và `.env` cấu hình public tại host.
- `/opt/device-lab/current`: symlink đến release đang chạy.
- `/opt/device-lab/shared/compose.staging.yaml`: override tài nguyên, HTTPS, mount Nginx/ACME và log rotation.
- `/opt/device-lab/shared/nginx.conf` và `locations.conf`: cấu hình staging riêng, không phải cấu hình mặc định trong Git. Nginx dùng Docker DNS cho upstream để phục hồi sau app restart. Chỉ tin X-Forwarded-Proto/real IP từ các IP proxy đã đối chiếu; giữ HTTP → HTTPS mà không tạo redirect loop.
- `/opt/device-lab/shared/acme`: webroot HTTP-01; `/etc/letsencrypt`: chứng chỉ và private key chỉ ở VPS.

Chứng chỉ origin hợp lệ, hết hạn ngày 04/02/2027; kết nối trực tiếp origin được kiểm tra với xác minh TLS, không bỏ qua certificate validation. `certbot.timer` active; `certbot renew --dry-run --run-deploy-hooks` đạt, hook kiểm tra Nginx rồi reload. Chứng chỉ ở proxy do nhà cung cấp quản lý riêng; chưa xác minh chế độ TLS giữa proxy và origin, không suy ra end-to-end TLS từ việc cả hai đầu có chứng chỉ.

Kết quả: production image build thành công; app healthy trước/sau restart chủ động; Nginx syntax đạt, health qua origin/public đạt. Sau restart OOMKilled=false, Error rỗng và port Node vẫn private. HTTP public 308 sang HTTPS, VI/EN 200, canonical đúng domain và sitemap 100 URL duy nhất. HTTP smoke health + 34 route/policy đạt; 45 E2E staging đạt trên Chromium/Firefox/WebKit. Chi tiết và giới hạn trong [TESTING.md](TESTING.md) và [qa/staging-2026-11-06.json](qa/staging-2026-11-06.json).

**Tiêu chí bảo mật còn mở:** lúc 15:58 ngày 06/11/2026 (Asia/Saigon), CSP có ở origin nhưng không có ở response public VI/EN dù dùng query mới; Permissions-Policy vẫn đúng. Đã báo người dùng và giữ nguyên cấu hình proxy theo chỉ dẫn, không ghi nhận việc chuyển tiếp CSP đã được xác minh. Khi quản trị viên hoàn tất cấu hình, cần đo lại public header và đối chiếu policy động của route camera/microphone/gamepad. Chưa đóng Final Acceptance.

Lệnh vận hành tại VPS (không chứa thông tin đăng nhập):

```bash
cd /opt/device-lab/current
docker compose -f compose.yaml -f /opt/device-lab/shared/compose.staging.yaml ps
docker compose -f compose.yaml -f /opt/device-lab/shared/compose.staging.yaml logs --tail=100 app nginx
docker compose -f compose.yaml -f /opt/device-lab/shared/compose.staging.yaml exec -T nginx nginx -t
curl --fail https://nguyenanhtruc.io.vn/api/health
sudo certbot renew --dry-run --run-deploy-hooks
```

Nâng cấp/rollback phải dùng **cả hai file Compose** như trên; ghi lại tag/image ID, giữ image cũ và kiểm tra health sau thay đổi. Không chạy `down` hoặc prune trong quy trình smoke public. Không có release ứng dụng cũ trên VPS để kiểm chứng rollback lần đầu; chưa thử reboot host hoặc drain request dài. Các cấu hình staging ngoài Git cần được quản trị viên sao lưu cùng `/etc/letsencrypt` theo quy trình vận hành riêng; không đưa private key, `.env` hoặc raw log vào repository.

## Checkpoint milestone trước triển khai

Phase 2 Milestone 6 (05/11/2026). Permissions-Policy thêm gamepad=() mặc định; chỉ sáu URL gamepad VI/EN có gamepad=(self), vẫn chặn camera/microphone. Các route camera/microphone giữ quyền self riêng và chặn gamepad. PolicyLink tải document mới khi vào/rời cả ba nhóm; Nginx chuyển tiếp header Next.js. [CI 41984091737](https://github.com/anhtruc1803/checkall/actions/runs/41984091737) source 76a71ce đạt Docker trong 81 giây: HTTP smoke health + 34 route VI/EN/policy ba checkpoint, private Node port/restart/stop-start, SIGTERM exit 143/OOMKilled false/Error rỗng; artifacts logs/containers/shutdown đã đọc, không lỗi ứng dụng hoặc HTTP 4xx/5xx. Image ID runner sha256:69b281c7583dc29617d017e0e89d6372c8c4e66c4a5757986b47433965b61e9f. Máy Windows không có Docker CLI; không tuyên bố Docker cục bộ hoàn chỉnh hoặc kế thừa kết quả M5 cho M6. Không thêm backend/haptics/service, không triển khai VPS/registry tại checkpoint M6; enforcement phụ thuộc browser và được kiểm tra riêng. Kết quả source M6 ở PROGRESS/qa JSON.

Checkpoint lịch sử: Phase 2 Milestone 5 (05/11/2026). Sáu URL camera VI/EN khai báo camera=(self), microphone=(), geolocation=(); bốn URL microphone/spectrum khai báo camera=(), microphone=(self), geolocation=(); route khác chặn cả hai. PolicyLink tải document mới vào/rời mỗi nhóm, kể cả locale; Nginx chuyển tiếp header Next.js. HTTP smoke hiện health + 28 route VI/EN kèm policy ở ba checkpoint. Máy Windows không có lệnh Docker; không tuyên bố Docker cục bộ hoàn chỉnh. [CI 41956011535](https://github.com/anhtruc1803/checkall/actions/runs/41956011535) source f260bfd đạt Docker smoke trong 70 giây; đã đọc artifacts: production build/healthy/Nginx, 28 route/policy ba checkpoint, private Node port/restart/stop-start, SIGTERM exit 143/OOMKilled false/Error rỗng, không lỗi ứng dụng hoặc HTTP 4xx/5xx. Image ID runner sha256:4506b859f7205258f51d88e5b4027dc2e4dc4548380dcf39d4a86039655ab9c4. Chi tiết trong PROGRESS.md/qa/phase2-milestone5.json. Không triển khai VPS hoặc HTTPS production, không push image registry. WebKit automation không thay Safari; native header enforcement chưa xác minh được trong runtime hiện tại vẫn là tiêu chí mở.

Checkpoint lịch sử: Phase 2 Milestone 4 (05/11/2026). Chỉ hai route microphone/spectrum ở VI/EN có microphone=(self); mọi route khác vẫn camera=(), microphone=(), geolocation=(). Nginx chuyển tiếp policy của Next.js. PolicyLink tải document mới khi đi vào/rời nhóm microphone; tránh policy cũ tồn tại sau soft navigation. HTTP smoke qua Nginx mở rộng health + 22 route VI/EN và assertion policy ở ba checkpoint. Đã xác minh CI source 8f6e773 như ghi bên dưới, không kế thừa Docker M3. Không thêm dịch vụ production, database hoặc endpoint capture; PulseAudio chỉ thuộc môi trường CI. Kết quả thật ở PROGRESS.md và qa/phase2-milestone4.json; chưa triển khai VPS/HTTPS production.

Source 8f6e773 đã đạt Docker Linux CI [41949819465](https://github.com/anhtruc1803/checkall/actions/runs/41949819465) trong 78 giây: build/healthy/Nginx, 22 route VI/EN với policy ba checkpoint, private Node port, restart/stop-start và SIGTERM exit 143/OOMKilled false/Error rỗng. Artifact logs/containers/shutdown đã đọc, không có lỗi ứng dụng hoặc HTTP 4xx/5xx trong smoke. Image ID runner sha256:5dc19a2adc01b1b6fa93b6ab370ff22258784c732e55af479875f9a4f020e9bf, không phải digest đã push registry. E2E standalone kiểm tra đủ 68 route công cụ; proxy smoke là 22 route đại diện. Browser phải tự hỗ trợ enforcement của Permissions-Policy; việc gửi đúng header không chứng minh Firefox/WebKit runtime đã chặn, hai case đó được ghi skip. Không tuyên bố kiểm tra Docker cục bộ hoàn chỉnh hoặc triển khai VPS/HTTPS production.

Checkpoint lịch sử: Phase 2 Milestone 3. Ba công cụ audio chỉ chạy browser-local; không cần microphone/camera hoặc sửa Permissions-Policy. Docker HTTP smoke mở rộng lên 18 route VI/EN (gồm ba audio) qua Nginx, kiểm tra trước/sau restart và stop/start. Windows không có Docker Engine sử dụng được; bằng chứng job Linux source 1066568 được ghi bên dưới, không kế thừa run M2. Kết quả thực tế đã chốt cuối PROGRESS.md và qa/phase2-milestone3.json. Không triển khai VPS, push image registry hoặc xác minh HTTPS production trong tác vụ này.

Source 1066568 đã đạt Docker smoke Linux [41027637979](https://github.com/anhtruc1803/checkall/actions/runs/41027637979) trong 70 giây. Đã tải/đọc logs/containers/shutdown: build/healthy/Nginx, health + 18 route VI/EN ba checkpoint, Node không publish port, restart và stop/start, SIGTERM exit 143/OOMKilled false/Error rỗng. Không có lỗi ứng dụng hoặc HTTP 4xx/5xx trong smoke; image ID runner sha256:76b56e0d8a916deddaa5a50cd7449ed3e73817c5f5b084cb6848fd0fe9b08cdd, không phải digest đã push registry. E2E standalone bao phủ đủ 64 route công cụ; proxy smoke là 18 route đại diện, không phải toàn bộ 64. Native audio CI dùng PulseAudio null sink trên runner, không thêm dịch vụ này vào production Compose. Không xác nhận thiết bị audio/HTTPS production hoặc triển khai VPS.

Checkpoint lịch sử: Phase 2 Milestone 2, ngày 30/10/2026. Tám công cụ bổ sung chỉ chạy browser-local; không thêm backend endpoint, quyền camera/microphone hoặc thay đổi kiến trúc Docker/Nginx. Policy camera=()/microphone=()/geolocation=() giữ nguyên. Docker smoke cần xác minh lại image/source mới trên CI Linux; kết quả run/commit được ghi ở cuối PROGRESS.md, không tự kế thừa kết quả milestone trước.

Source 097404e đã đạt Docker smoke ở [run 41007493526](https://github.com/anhtruc1803/checkall/actions/runs/41007493526) trong 72 giây, cùng job verify thành công. Đã kiểm tra image build, healthy, Nginx, health + tám route VI/EN đại diện ba thời điểm, private Node port, restart và SIGTERM stop/start; đọc artifact logs/containers/shutdown không có lỗi trong smoke. Image ID cục bộ runner sha256:04000eaac12e8cdb4a7ab2d6a8608dcc3a79207a89d9cfaf9a6716fe89f2eb5b, không phải image digest đã push registry. Các route công cụ đủ 58 URL được E2E trên standalone app; smoke qua proxy không bao phủ toàn bộ 58. Chưa triển khai VPS/HTTPS production.

## Điều kiện

VPS Linux có Docker Engine và Docker Compose plugin; DNS A/AAAA trỏ về VPS hoặc reverse proxy có origin đúng; tường lửa chỉ mở cổng web cần thiết, SSH theo chính sách của quản trị viên. Không mở cổng Node 3000 công khai. Staging đã triển khai như mục đầu; các bước tổng quát bên dưới cần điều chỉnh theo layout thực tế khi áp dụng.

Ứng dụng dùng Node.js 24 LTS, Next.js standalone, user UID/GID 1001, filesystem read-only với cache/tmp riêng. Nginx reverse proxy là cổng truy cập duy nhất. Không có database, secrets hoặc thông tin đăng nhập mặc định.

## Chuẩn bị bản phát hành

```bash
cp .env.example .env
```

Sửa `.env`:

```dotenv
SITE_URL=https://YOUR_DOMAIN
RELEASE_TAG=YOUR_IMMUTABLE_RELEASE_TAG
```

`YOUR_DOMAIN` và tag chỉ là ký hiệu phải thay. `SITE_URL` không có dấu `/` cuối và phải khớp origin truy cập. Giá trị được truyền vào build vì metadata/sitemap được prerender; thay domain phải build lại. Nên khóa digest base images và lưu image release trong registry nội bộ của bạn khi chốt bản production.

```bash
docker compose config --quiet
docker compose build app
docker compose up -d --wait
docker compose ps
docker compose exec nginx nginx -t
curl -f http://localhost/api/health
```

`compose.yaml` ban đầu chỉ phục vụ HTTP ở cổng 80 để bootstrap chứng chỉ. HTTP không phải cấu hình phát hành Internet cuối cùng; hoàn tất HTTPS bên dưới trước khi công bố.

## Cấp chứng chỉ HTTPS lần đầu

1. Xác nhận DNS trỏ về VPS và cổng 80/443 có thể truy cập từ Internet. Dừng các dịch vụ khác đang chiếm cổng 80 của VPS do bạn quản lý theo quy trình riêng.
2. Cài Certbot theo hướng dẫn chính thức của hệ điều hành. Chưa giả định có chứng chỉ.
3. Tạo thư mục `deploy/acme` và `deploy/certificates` trên VPS. Thêm volume chỉ đọc `./deploy/acme:/var/www/acme:ro` vào service nginx. Thêm location ACME vào server HTTP trong `nginx.conf`:

```nginx
location ^~ /.well-known/acme-challenge/ {
    root /var/www/acme;
    default_type text/plain;
}
```

4. Kiểm tra `nginx -t` rồi reload. Cấp chứng chỉ bằng webroot, thay domain và email thật:

```bash
sudo certbot certonly --webroot -w ./deploy/acme -d YOUR_DOMAIN --email YOUR_EMAIL --agree-tos
```

5. Dùng `deploy/nginx.https.conf.template` làm cấu hình mới. Thay `YOUR_DOMAIN` bằng domain thật, giữ nguyên các biến Nginx `$host`, `$scheme`, `$remote_addr`, `$proxy_add_x_forwarded_for` và `$request_uri`. Mount `/etc/letsencrypt:/etc/letsencrypt:ro` vào container Nginx, thêm mapping `443:443` và volume ACME. File HTTPS dùng đường dẫn live của Certbot; chứng chỉ và private key chỉ ở VPS, không đưa vào Git.
6. `docker compose config --quiet`, `docker compose exec nginx nginx -t`, rồi reload Nginx. Sau khi cập nhật port mapping cần `docker compose up -d nginx` để tạo lại container. Nếu nginx mới không khởi động, xem log và phục hồi HTTP config trước đó để sửa chứng chỉ.

## Gia hạn

Bật systemd timer của Certbot hoặc lịch được quản trị viên duyệt. Chạy thử `sudo certbot renew --dry-run`. Dùng deploy hook để chạy `docker compose exec -T nginx nginx -t` rồi `docker compose exec -T nginx nginx -s reload` **chỉ sau khi gia hạn thành công**, với working directory tuyệt đối của bản triển khai. Webroot ACME và cổng 80 phải vẫn truy cập được. Theo dõi lỗi gia hạn và ngày hết hạn; không giả định timer đã được bật.

Nguồn vận hành: [Certbot](https://certbot.eff.org/instructions), [Nginx HTTPS](https://nginx.org/en/docs/http/configuring_https_servers.html), [Compose](https://docs.docker.com/compose/).

## Nâng cấp

1. Ghi lại source revision, `RELEASE_TAG` và image ID đang chạy; giữ image cũ, không prune ngay.
2. Chạy typecheck/lint/unit/build/E2E trong môi trường kiểm tra. Build image với tag mới, không ghi đè tag release cũ.
3. Đặt `.env` về tag mới; `docker compose up -d --no-build --wait app`.
4. Kiểm tra health, trang VI/EN, calculator, capture bàn phím, CPS và log. Reload Nginx nếu cấu hình đổi.
5. Một replica có thể có khoảng gián đoạn ngắn; nếu cần zero-downtime phải thiết kế thêm blue/green trước khi cam kết.

## Rollback

Đổi `RELEASE_TAG` về tag bất biến trước đó và chạy:

```bash
docker compose up -d --no-build --wait app
docker compose ps
curl -f http://localhost/api/health
```

Nếu cấu hình Nginx thay đổi, phục hồi bản config đã kiểm tra, chạy `nginx -t`, rồi reload. Không cần migration dữ liệu server. Dữ liệu localStorage thuộc browser của người dùng; code giữ schema validation và fallback cho dữ liệu cũ.

## Xử lý sự cố

| Triệu chứng                | Kiểm tra và xử lý                                                                                           |
| -------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 502 Bad Gateway            | `docker compose logs --tail=200 app nginx`; kiểm tra app healthy và port nội bộ 3000; app phải bind 0.0.0.0 |
| Container restart liên tục | Kiểm tra image, quyền cache UID 1001, giới hạn RAM và health endpoint                                       |
| Static assets 404          | Dockerfile phải copy `.next/static` bên cạnh standalone; chạy local dùng `pnpm start`                       |
| Canonical sai domain       | Sửa SITE_URL và build lại app, vì metadata được tạo lúc build                                               |
| API bị hạn chế             | HTTPS, Permissions-Policy, Fullscreen support; không cấp camera/microphone cho Phase 1                      |
| Không lưu được kết quả     | Browser chặn localStorage hoặc hết quota; UI có thông báo và vẫn cho phép dùng công cụ                      |
| Nginx không khởi động      | `nginx -t`, đường dẫn chứng chỉ/MIME, DNS service app trong Compose, volume và lỗi cấu hình                 |
| Không qua được rate limit  | Xem mã 503/429 và điều chỉnh limit theo tải thực; không bỏ toàn bộ kiểm soát tài nguyên                     |

Nginx access log chỉ ghi request HTTP theo mặc định, không chứa log phím/chuột vì ứng dụng không gửi chúng. Đặt thời hạn lưu log phù hợp trên VPS. Các giới hạn kiểm chứng tại máy phát triển được ghi trong `PROGRESS.md`.

## QA Linux có Docker Engine

Không cần kết nối VPS để kiểm tra image. Trên máy Linux/runner tạm có Docker, Node.js 24 và Compose:

```bash
bash scripts/docker-smoke.sh
```

Script dùng project Compose riêng `device-lab-qa-*`, bind Nginx vào loopback cổng 8080 và đặt SITE_URL đúng origin QA. Các bước bắt buộc: build image; chờ healthcheck healthy; `nginx -t`; health và tám route VI/EN qua proxy; xác nhận app không có published port; restart app rồi kiểm tra lại; SIGTERM shutdown phải có exit code 143 theo Next.js 16.4.3, không OOM hoặc SIGKILL 137; start và chờ healthy lần nữa. Lưu trạng thái shutdown vào artifacts/docker/shutdown.json. Cuối lượt luôn thu log/trạng thái vào `artifacts/docker/` rồi dọn đúng project QA. Script không dùng volume database và không kết nối hạ tầng production.

Đã đối chiếu tài liệu self-hosting và source Next.js cài trong node_modules: start-server đóng HTTP/Next server và cleanup listeners trước khi gọi process.exit(143) cho SIGTERM. Vì vậy exit 143 trong lượt stop chủ động này không được coi là crash chỉ vì khác 0. Kiểm thử smoke hiện không chứng minh drain một request dài đang xử lý, vì Phase 1 chưa có endpoint tác vụ dài.

`HTTP_BIND` và `HTTP_PORT` có thể cấu hình ở Compose; mặc định triển khai vẫn là Nginx `0.0.0.0:80`, Node 3000 chỉ được expose trong network nội bộ. Không dùng giá trị loopback QA làm cấu hình Internet nếu muốn phục vụ người dùng ngoài VPS.

CI chạy cùng script và upload bằng chứng khi thành công hoặc lỗi. Chỉ ghi Docker đã xác minh sau khi job thực sự hoàn tất; kiểm tra config bằng Compose CLI trên Windows không tương đương build/chạy container Linux. HTTPS công khai, DNS, chứng chỉ và gia hạn vẫn cần kiểm tra trong môi trường staging được cho phép.

### Kết quả thực chạy

Milestone nền tảng Phase 2 giữ nguyên policy camera=()/microphone=() trên các route công bố, không mở API media chỉ vì đã có helper permission/session. Khi một công cụ media thực sự được công bố mới thiết kế policy theo route và kiểm thử HTTPS/quyền tương ứng; không cấu hình camera/microphone=(\*) toàn website. Kết quả Docker của revision Phase 2 phải dẫn CI mới ở cuối PROGRESS.md, không mặc định kế thừa run Phase 1 dưới đây.

Job docker-smoke của [run 40816709418](https://github.com/anhtruc1803/checkall/actions/runs/40816709418) trên commit d82120b đạt trong 1 phút 23 giây. Image ID cục bộ runner: sha256:e5c59bd5abf564c3bdb24ed7b9e0a97022580f3748f6bb0c47b9f07e690df9a8 (không phải digest image đã push registry). Nginx syntax, health và tám route VI/EN qua proxy đạt trước/sau restart và sau stop/start. Port app không publish, trạng thái sau start healthy, shutdown chủ động exited 143/OOMKilled false/Error rỗng. Đã tải và đọc log: không có lỗi ứng dụng hay HTTP 4xx/5xx trong luồng smoke. Artifact CI giữ logs.txt, containers.json và shutdown.json; đây là QA runner, chưa phải kiểm thử VPS hoặc HTTPS production.

## Candidate tiện ích Milestone 1 — chỉ local, 19/11/2026

Người dùng yêu cầu làm local để duyệt. Candidate có 42 công cụ (40 thiết bị cũ + U01/U02), category `/utilities`, 106 URL nội dung trong sitemap và build tạo 112 trang; chưa commit/push/CI từ xa/SSH/deploy. Bản public gần nhất đã bàn giao ngày 16/11 có 40 công cụ; nhiệm vụ này không cập nhật website công khai. Không chỉnh DNS/proxy/CSP/VPS trong lượt này.

Đã nâng Next.js và eslint-config-next chính xác từ 16.4.3 lên 16.4.6 trong local, cập nhật lockfile, do build đầu tiên bị SecurityFatalError và audit báo hai advisory Next.js moderate. [Advisory cache qua unstable_cache](https://github.com/vercel/next.js/security/advisories/GHSA-mfr8-8qww-v76h) và [advisory nested use cache](https://github.com/vercel/next.js/security/advisories/GHSA-vc7v-qv4w-wrv8) công bố bản vá từ 16.4.5. Không khẳng định đã có khai thác trên ứng dụng. Audit production sau cập nhật không còn advisory; audit toàn bộ vẫn có hai moderate trong glob/minimatch của công cụ lint/Lighthouse, cần xử lý bảo trì riêng, không nhận toàn bộ dependency sạch.

`scripts/smoke-http.mjs` đã mở rộng health + 40 route/policy VI/EN, gồm danh mục và hai tiện ích; job Docker smoke hiện có sẽ tự chạy phạm vi mới khi được push sau này. Máy local không có Docker CLI/Engine sử dụng được; chưa build/chạy image candidate và chưa xác minh shutdown/restart của Next.js 16.4.6 trong container. Không kế thừa kết quả Docker của commit public cũ. Linux QA trước phát hành: `pnpm install --frozen-lockfile`, typecheck/lint/unit/build/full E2E trên ba engine và mobile; `bash scripts/docker-smoke.sh`; kiểm tra log/health/Nginx/Node nội bộ/restart/shutdown. Giữ assertion exit code hiện tại, điều tra nếu khác thay vì sửa để pass. Đo Lighthouse sạch ít nhất ba lượt trên homepage và hai tiện ích VI/EN trước khi kết luận ≥90.

Preview candidate chỉ bind `127.0.0.1:3100`. Dừng đúng tiến trình preview trước khi build lại trên Windows: để server giữ thư mục `.next/standalone` có thể gây EBUSY. Trong lượt này đã gặp và khắc phục bằng dừng đúng PID preview rồi chạy lại build thành công, không xóa source hoặc thay cấu hình build. Sau build chạy lại `HOSTNAME=127.0.0.1 PORT=3100 pnpm start` (cú pháp biến môi trường tùy shell). Link review: `/vi/utilities/number-to-words`, `/vi/utilities/percentage`, thêm `/en` tương ứng. Người dùng duyệt local không thay cho nghiệm thu release, phần cứng thật hoặc Safari thật.
