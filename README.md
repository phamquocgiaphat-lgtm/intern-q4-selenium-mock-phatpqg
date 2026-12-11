# The-Internet Automation Framework (Selenium + TypeScript)

Framework kiểm thử tự động hóa giao diện web (UI Automation Testing) viết bằng **TypeScript (ESM)** và **Selenium WebDriver**, xây dựng theo kiến trúc phân lớp của `automation-ts-core` để kiểm thử trang mẫu [https://the-internet.herokuapp.com/](https://the-internet.herokuapp.com/).

---

## 1. Công nghệ & Kiến trúc thư mục

### Công nghệ sử dụng

| Thành phần             | Công nghệ / Thư viện                                                 | Vai trò                                                                         |
| ---------------------- | -------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Ngôn ngữ               | TypeScript `6.0.x` (strict mode, ESM / `nodenext`, alias `@/*`)      | Đảm bảo an toàn kiểu dữ liệu và chuẩn hóa cấu trúc code                         |
| Điều khiển trình duyệt | `selenium-webdriver` `4.44.x`                                        | Tự động hóa thao tác trình duyệt (Chrome, Edge, Firefox, Safari)                |
| Test Runner            | Jest `30.4.x` + `ts-jest` `29.4.x` (ESM)                             | Thực thi test song song và thống kê coverage                                    |
| Validate cấu hình      | Zod `4.4.x`                                                          | Kiểm tra schema cho file JSON cấu hình driver (`zDriver`) và cookie (`zCookie`) |
| Báo cáo & Logging      | `allure-jest` `3.10.x`, `allure-commandline`, `pino` + `pino-pretty` | Ghi log từng bước kèm ảnh chụp viewport PNG đính kèm vào Allure step            |
| Chất lượng code        | ESLint `10.x` + Prettier `3.8.x`                                     | Kiểm soát rule JSDoc, import alias `@/`, sắp xếp import và định dạng code       |

### Kiến trúc thư mục

Project tách biệt rõ 4 thành phần chính: **Config/Driver**, **Core/Utils (Facade 3 tầng)**, **Page Objects**, và **Tests**:

```text
.
├── .claude/
│   ├── rules/                         # Bộ quy tắc kỹ thuật bắt buộc cho AI & developer
│   │   ├── allure-logging.md          # Quy chuẩn log step & screenshot qua AllureSelenium
│   │   ├── architecture-constraints.md# Ràng buộc kiến trúc 3 tầng & barrel exports
│   │   ├── coding-conventions.md      # Quy chuẩn TS, arrow function, JSDoc, @/ alias
│   │   ├── file-naming.md             # Quy tắc tiền tố _ (private) và kebab-case
│   │   ├── page-object-conventions.md # Quy chuẩn viết Page Object & BaseElement
│   │   ├── ref-the-internet-app.md    # Đặc tả selector & hành vi của 44 trang mục tiêu
│   │   └── testing-conventions.md     # Quy chuẩn viết Jest spec (AAA, // Data, teardown)
│   └── skills/
│       └── scaffold-feature-test/     # Quy trình 4 bước sinh Page Object + Spec từ tên chức năng
│           └── SKILL.md
├── src/
│   ├── config/                        # [Config/Driver] Cấu hình trình duyệt & baseUrl
│   │   └── the-internet-app.json
│   ├── lib/                           # [Core & Utils]
│   │   ├── allure/                    # Lớp báo cáo AllureSelenium (step + pino + screenshot)
│   │   ├── contexts/                  # Lớp domain wrapper: BaseElement, EC, ActionChain
│   │   │   ├── context-test.ts        # Barrel export: EC, ActionChain, BaseElement
│   │   │   └── selenium/
│   │   ├── enums/                     # BrowserEnum, LogEnum, OsEnum + enum.ts barrel
│   │   ├── helpers/                   # Kiến trúc Facade 3 tầng
│   │   │   ├── helper.ts              # Public static facade (Helper)
│   │   │   ├── common-helpers/        # Utils thuần: OS, Path, String, File, Json(Zod), Number
│   │   │   └── selenium-helpers/      # Selenium utils: Driver, Alert, IFrame, JS, Scroll, Screenshot, Select, Shadow, Cookie
│   │   ├── messages/                  # Thông báo lỗi tập trung (Message.ERROR.*)
│   │   ├── schema/                    # Zod schemas (_z-driver.ts, _z-cookie.ts + schema.ts barrel)
│   │   ├── settings/                  # Hằng số cấu hình (COMMON, SELENIUM, ALLURE, JEST)
│   │   └── types/                     # TypeScript type aliases
│   ├── pages/                         # [Page Objects]
│   │   ├── _base-page.ts              # BasePage dùng chung (openHome, navigateToFeature, getCurrentUrl)
│   │   ├── _checkboxes-page.ts        # Page Object cho /checkboxes
│   │   ├── _dropdown-page.ts          # Page Object cho /dropdown
│   │   ├── _javascript-alerts-page.ts # Page Object cho /javascript_alerts
│   │   ├── _login-page.ts             # Page Object cho /login
│   │   ├── _secure-area-page.ts       # Page Object cho /secure
│   │   └── page.ts                    # Barrel export cho tất cả Page Objects
│   ├── tests/
│   │   └── specs/                     # [Tests] Các file Jest test spec
│   │       ├── checkboxes.spec.ts
│   │       ├── dropdown.spec.ts
│   │       ├── form-authentication.spec.ts
│   │       └── javascript-alerts.spec.ts
│   └── index.ts                       # Smoke entry point
├── HARNESS.md                         # Hướng dẫn & template tổng hợp cho AI sinh test nhanh
├── CLAUDE.md                          # Tài liệu tham chiếu nhanh cho AI agent
├── jest.config.js                     # Cấu hình Jest ESM + Allure resultsDir
├── allure-teardown.js                 # Tự động tạo Allure HTML report sau khi chạy Jest
├── eslint.config.js                   # Cấu hình ESLint + Prettier + JSDoc + import sorting
├── tsconfig.json                      # Cấu hình TypeScript strict + path alias @/*
└── package.json
```

### Nguyên tắc thiết kế nổi bật

1. **Facade 3 tầng (`Helper` → Aggregator → Private Impl):** Code test và Page Object chỉ gọi qua public facade `Helper` (`src/lib/helpers/helper.ts`) và các barrel file (`page.ts`, `context-test.ts`, `schema.ts`, `enum.ts`, `setting.ts`), không import trực tiếp các file private có tiền tố `_` từ bên ngoài thư mục.
2. **Tách biệt hoàn toàn Page Object & Test Spec:** Toàn bộ locator `By.xpath(...)` và thao tác qua `BaseElement` (tự động wait presence → scroll → wait visible → wait enabled) nằm trong `src/pages/`; file `.spec.ts` chỉ mô tả kịch bản kiểm thử theo mô hình **AAA (Arrange / Act / Assert)**.
3. **Allure Step Logging tự động:** Mọi bước thao tác được bọc trong `AllureSelenium.log(...)` để tự động đánh số bước, in log qua `pino` và chụp ảnh viewport PNG đính kèm báo cáo.

---

## 2. Cách bộ AI Harness (Rules & Prompts) hoạt động

Project tích hợp sẵn hệ thống **AI Harness** gồm [HARNESS.md](HARNESS.md), [CLAUDE.md](CLAUDE.md), skill [`.claude/skills/scaffold-feature-test/SKILL.md`](.claude/skills/scaffold-feature-test/SKILL.md) và 7 file luật trong [`.claude/rules/`](.claude/rules/) để chuẩn hóa và tăng tốc quá trình tạo test mới.

### Cơ chế hoạt động khi thêm chức năng mới

Khi bạn đưa cho AI một yêu cầu ngắn gọn dạng:

> _"Dựa theo HARNESS.md và `.claude/rules/`, hãy viết Page Object và test script cho chức năng `<Tên chức năng>`."_

AI sẽ tự động đi qua 4 bước chuẩn hóa:

1. **Tra cứu đặc tả đã kiểm chứng (`.claude/rules/ref-the-internet-app.md`):**
   - Lấy chính xác text của link trên trang chủ để điều hướng (`navigateToFeature(...)`), đường dẫn đích, các selector DOM và kết quả mong đợi cho chức năng đó trong danh sách 44 trang của `the-internet.herokuapp.com`.
2. **Sinh Page Object đúng chuẩn (`.claude/rules/page-object-conventions.md` & `file-naming.md`):**
   - Tạo file `src/pages/_<feature-kebab>-page.ts` kế thừa `BasePage`.
   - Chuyển toàn bộ locator sang `By.xpath(...)`, bọc bằng `BaseElement` (hoặc gọi `Helper.*` cho alert/iframe/JS).
   - Cập nhật barrel export tại `src/pages/page.ts`.
3. **Sinh Test Spec đúng chuẩn (`.claude/rules/testing-conventions.md` & `allure-logging.md`):**
   - Tạo `src/tests/specs/<feature-kebab>.spec.ts`.
   - Gom toàn bộ hằng số/dữ liệu test vào một khối `// Data` duy nhất ở đầu `describe(...)`.
   - Đọc cấu hình từ `src/config/the-internet-app.json` bằng `zDriver`, điều hướng từ trang chủ `/` bằng `openHome()` + `navigateToFeature()`, bọc các bước trong `AllureSelenium.log(...)`, reset bước & đóng trình duyệt trong `afterEach`.
4. **Tự kiểm chứng bằng Quality Gates (`.claude/rules/coding-conventions.md`):**
   - Chạy `npm run build` (`tsc`) để đảm bảo đúng kiểu dữ liệu strict.
   - Chạy `npm run lint` / `npm run fix` (`eslint` + `prettier`) để kiểm tra JSDoc, thứ tự import, alias `@/` và quy tắc đặt tên.
   - Chạy `npm test -- src/tests/specs/<feature-kebab>.spec.ts` để xác minh test chạy pass thực tế trên trang web.

---

## 3. Danh sách các kịch bản test đã phủ

Hiện tại bộ test đã phủ **4 chức năng (4 test suites, 6 test cases)** trên [https://the-internet.herokuapp.com/](https://the-internet.herokuapp.com/):

| Chức năng               | Đường dẫn            | File Test Spec                                | Page Object                   | Kịch bản kiểm thử đã phủ                                                                                                                                                                                                                                                                                                                     |
| ----------------------- | -------------------- | --------------------------------------------- | ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Form Authentication** | `/login` → `/secure` | `src/tests/specs/form-authentication.spec.ts` | `LoginPage`, `SecureAreaPage` | 1. Đăng nhập thành công với `tomsmith` / `SuperSecretPassword!`, kiểm tra URL `/secure`, heading `"Secure Area"`, thông báo `"You logged into a secure area!"` và nút Logout.<br>2. Đăng nhập sai mật khẩu (`WrongPassword!`), kiểm tra giữ nguyên tại `/login`, hiển thị thông báo `"Your password is invalid!"` và nút Login vẫn hiển thị. |
| **Checkboxes**          | `/checkboxes`        | `src/tests/specs/checkboxes.spec.ts`          | `CheckboxesPage`              | 1. Checkbox 1: kiểm tra trạng thái mặc định chưa tích (`false`), click tích (`true`) rồi click bỏ tích (`false`).<br>2. Checkbox 2: kiểm tra trạng thái mặc định đã tích (`true`), click bỏ tích (`false`) rồi click tích lại (`true`).                                                                                                      |
| **Dropdown**            | `/dropdown`          | `src/tests/specs/dropdown.spec.ts`            | `DropdownPage`                | 1. Chọn `"Option 1"` theo text (xác nhận `value === "1"` và `isOptionSelected("Option 1") === true`), sau đó chọn `"Option 2"` theo value (xác nhận `value === "2"` và `isOptionSelected("Option 2") === true`).                                                                                                                             |
| **JavaScript Alerts**   | `/javascript_alerts` | `src/tests/specs/javascript-alerts.spec.ts`   | `JavaScriptAlertsPage`        | 1. Bấm nút **Click for JS Alert**, xác nhận nội dung dialog `"I am a JS Alert"`, chấp nhận alert và kiểm tra dòng thông báo kết quả `"You successfully clicked an alert"`.                                                                                                                                                                   |

---

## 4. Hướng dẫn cài đặt và chạy test

### Yêu cầu môi trường

- **Node.js** `>= 20` (khuyến nghị Node `22+` / `24+`, hỗ trợ ESM `--experimental-vm-modules`).
- **npm** đi kèm Node.js.
- **Trình duyệt Google Chrome** (mặc định trong `src/config/the-internet-app.json`; `selenium-webdriver` 4.x tự động quản lý `chromedriver` thông qua Selenium Manager).
- **Java Runtime (JRE/JDK)** _(tùy chọn)_: Chỉ cần nếu muốn sinh HTML report từ dữ liệu thô Allure (`allure-teardown.js` sẽ tự bỏ qua bước render HTML một cách an toàn nếu máy chưa cài Java).

### Các bước cài đặt từ đầu

1. **Cài đặt các thư viện phụ thuộc:**

```bash
npm install
```

_(Nếu trên Windows chưa thêm `node`/`npm` vào `PATH` hệ thống và dùng Node đi kèm Visual Studio, hãy đảm bảo thư mục chứa `node.exe` và `npm.cmd` đã được thêm vào `PATH` trước khi chạy lệnh.)_

2. **Kiểm tra cấu hình trình duyệt (tùy chọn):**

Mở `src/config/the-internet-app.json`. Mặc định framework chạy Chrome ở chế độ headless (`"--headless=new"`). Nếu muốn xem trình duyệt mở trực quan khi chạy test, chỉ cần xóa `"--headless=new"` khỏi mảng `optionList`.

### Các câu lệnh thường dùng

| Mục đích                                                     | Câu lệnh                                                  |
| ------------------------------------------------------------ | --------------------------------------------------------- |
| Chạy toàn bộ tất cả các bài test                             | `npm test`                                                |
| Chạy riêng một file test spec                                | `npm test -- src/tests/specs/form-authentication.spec.ts` |
| Chạy test ở chế độ theo dõi thay đổi (watch)                 | `npm run test:watch`                                      |
| Kiểm tra độ phủ code (coverage)                              | `npm run test:coverage`                                   |
| Kiểm tra kiểu dữ liệu TypeScript (`tsc`)                     | `npm run build`                                           |
| Kiểm tra quy chuẩn ESLint + Prettier                         | `npm run lint`                                            |
| Tự động sửa lỗi format & ESLint                              | `npm run fix`                                             |
| Chạy smoke entry point (`src/index.ts`)                      | `npm run main`                                            |
| Chạy test và tạo Allure HTML report _(cần Java)_             | `npm run allure:run`                                      |
| Tạo lại Allure HTML report từ lần chạy gần nhất _(cần Java)_ | `npm run allure:generate`                                 |

### Xem kết quả báo cáo

- Kết quả pass/fail và bảng coverage hiển thị trực tiếp trên terminal sau khi chạy `npm test`.
- Dữ liệu Allure thô (kèm ảnh chụp màn hình PNG sau mỗi step) được lưu theo timestamp tại `reports/<YYYYMMDD_HHMMSS>/1_result` (và nếu máy có Java, HTML report sẽ nằm tại `reports/<YYYYMMDD_HHMMSS>/2_report_serve`).
