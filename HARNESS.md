# AI Test Generation Harness (`the-internet.herokuapp.com`)

Tài liệu này giúp bạn **chỉ cần đưa tên một chức năng** trên trang `https://the-internet.herokuapp.com/` (ví dụ: _"Viết test cho chức năng Checkboxes"_, _"Viết test cho Dynamic Controls"_, _"Viết test cho Dropdown"_), AI sẽ tự động sinh Page Object và Test Script đúng 100% chuẩn framework của project.

---

## 1. Cách sử dụng nhanh

Khi yêu cầu AI viết test cho chức năng mới, chỉ cần nhắn:

> **"Dựa theo HARNESS.md và `.claude/rules/`, hãy viết Page Object và test script cho chức năng `<Tên chức năng>`."**

Ví dụ:

- `"Dựa theo HARNESS.md và .claude/rules/, hãy viết test cho chức năng Dropdown."`
- `"Viết test cho chức năng Dynamic Controls theo chuẩn framework."`

---

## 2. Quy trình bắt buộc AI phải thực hiện

1. **Tra cứu đặc tả trang web** trong [`.claude/rules/ref-the-internet-app.md`](.claude/rules/ref-the-internet-app.md) để lấy:
   - Tên link chính xác trên trang chủ (ví dụ: `"Form Authentication"`, `"Checkboxes"`, `"Dropdown"`).
   - Các selector đã kiểm chứng (chuyển sang **XPath** `By.xpath(...)`).
   - Luồng thao tác và kết quả mong đợi.
2. **Tạo Page Object** trong `src/pages/_<feature-kebab>-page.ts` kế thừa `BasePage` và export thêm ở `src/pages/page.ts`.
3. **Tạo Test Spec** trong `src/tests/specs/<feature-kebab>.spec.ts`.
4. **Kiểm tra chất lượng** bằng 3 lệnh:
   - `npm run build` (`tsc`)
   - `npm run lint` (hoặc `npm run fix`)
   - `npm test -- src/tests/specs/<feature-kebab>.spec.ts`

---

## 3. Bộ quy tắc cốt lõi (Bắt buộc tuân thủ)

| Quy tắc            | Chi tiết                                                                                                                                                                                                            |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Kiến trúc**      | Không gọi raw `driver.findElement()` trong `.spec.ts`. Toàn bộ locator và tương tác UI đặt trong `src/pages/_*-page.ts` thông qua `BaseElement` (`@/lib/contexts/context-test.ts`).                                 |
| **Locator**        | Chỉ dùng **`By.xpath(...)`**, tuyệt đối không dùng `By.css(...)` trong Page Object và Test Spec.                                                                                                                    |
| **Import**         | Chỉ dùng alias `@/` (cấm `../`). Cấm import file có tiền tố `_` từ thư mục khác; luôn import qua barrel (`@/pages/page.ts`, `@/lib/helpers/helper.ts`, `@/lib/schema/schema.ts`, `@/lib/contexts/context-test.ts`). |
| **Thứ tự Import**  | Nhóm `builtin` -> `external` -> `internal (@/)` -> `sibling`, cách nhau 1 dòng trống, xếp theo alphabet.                                                                                                            |
| **Hàm & Kiểu**     | Chỉ dùng arrow function / method có modifier (`public`/`private`), khai báo rõ return type, không dùng `function` declaration trong `src/**/*.ts`.                                                                  |
| **JSDoc**          | Mọi class, method, arrow function phải có JSDoc đầy đủ: mô tả kết thúc bằng dấu chấm `.`, `@param`, `@returns`.                                                                                                     |
| **Test Data**      | Mọi hằng số, credential, chuỗi kỳ vọng đặt trong khối `// Data` ở đầu `describe(...)`, không rải rác literal trong `it(...)`.                                                                                       |
| **Điều hướng**     | Luôn đi từ trang chủ `baseUrl` (`openHome`) rồi click link chức năng (`navigateToFeature`), không `driver.get` thẳng vào URL con trừ khi test trường hợp đặc biệt như Basic Auth.                                   |
| **Allure Logging** | Bọc mỗi bước thao tác/kiểm tra trong `AllureSelenium.log("mô tả bước", async () => { ... }, driver)` (không đánh số thứ tự thủ công) và gọi `await AllureSelenium.resetLog()` trong `afterEach`.                    |
| **AAA & Naming**   | `it("should <hành vi> when <điều kiện>")`, tách rõ Arrange / Act / Assert bằng dòng trống.                                                                                                                          |

---

## 4. Template chuẩn để sinh code mới

### Template Page Object (`src/pages/_<feature>-page.ts`)

```typescript
import { By, type WebDriver } from "selenium-webdriver";

import { BaseElement } from "@/lib/contexts/context-test.ts";

import BasePage from "./_base-page.ts";

/**
 * Page Object representing the <Feature> page.
 */
export default class FeaturePage extends BasePage {
  private static readonly SAMPLE_XPATH = "//input[@id='sample']";

  /**
   * Initialize FeaturePage with active WebDriver.
   *
   * @param {WebDriver} driver - Active WebDriver instance.
   */
  public constructor(driver: WebDriver) {
    super(driver);
  }

  /**
   * Perform sample action on the page.
   *
   * @param {string} value - Value to enter.
   * @returns {Promise<void>} Resolves when action completes.
   */
  public async enterSample(value: string): Promise<void> {
    const input = new BaseElement(
      By.xpath(FeaturePage.SAMPLE_XPATH),
      this.driver,
    );
    await input.clear();
    await input.sendKeys(value);
  }
}
```

### Template Test Spec (`src/tests/specs/<feature>.spec.ts`)

```typescript
import type { WebDriver } from "selenium-webdriver";

import AllureSelenium from "@/lib/allure/allure-selenium.ts";
import Helper from "@/lib/helpers/helper.ts";
import { zDriver } from "@/lib/schema/schema.ts";
import { FeaturePage } from "@/pages/page.ts";

describe("Feature Name", (): void => {
  // ----------------------------------------------
  // Data
  // ----------------------------------------------
  const CONFIG_PATH = "src/config/the-internet-app.json";
  const FEATURE_LINK = "Feature Link Text";

  let driver: WebDriver;
  let baseUrl: string;
  let featurePage: FeaturePage;

  // ----------------------------------------------
  // Setup / teardown
  // ----------------------------------------------
  beforeEach(async (): Promise<void> => {
    const data = await Helper.readJsonStaticFromRootHelper(
      CONFIG_PATH,
      zDriver,
    );
    const model = data[0]!;
    driver = await Helper.createDriverHelper(model);
    baseUrl = model.url;
    featurePage = new FeaturePage(driver);

    await AllureSelenium.log(
      "Navigate from home page to feature page",
      async (): Promise<void> => {
        await featurePage.openHome(baseUrl);
        await featurePage.navigateToFeature(FEATURE_LINK);
      },
      driver,
    );
  });

  afterEach(async (): Promise<void> => {
    await AllureSelenium.resetLog();
    if (driver) {
      await driver.quit();
    }
  });

  // ----------------------------------------------
  // Test cases
  // ----------------------------------------------
  it("should behave as expected when condition holds", async (): Promise<void> => {
    // Arrange
    let actualValue = "";

    // Act
    await AllureSelenium.log(
      "Perform feature action",
      async (): Promise<void> => {
        await featurePage.enterSample("hello");
      },
      driver,
    );

    // Assert
    await AllureSelenium.log(
      "Verify expected outcome",
      async (): Promise<void> => {
        expect(actualValue).toBeDefined();
      },
      driver,
    );
  });
});
```
