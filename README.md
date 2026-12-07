# IT and HR Workflow Samples

Three independent, fictional portfolio recreations of workflows I worked on at GenScript USA. They are not company software. This repository contains no original employer code, Word templates, employee records, internal identifiers, system addresses, or credentials. No demo contacts an employer system or sends messages.

| Sample | What you can try |
| --- | --- |
| HR change notices | Turn a fictional salary or role change record into its own notice. |
| Batch asset receiving | Simulate scanning devices that share the same batch details, preview the rows, and export a sample CSV. |
| Supply checkout and restock flags | Check out a fictional item and see a flag when stock is below its threshold. This is a prototype recreation, not evidence of production use. |

## Browser demos

Open `web/index.html` in a current browser. Everything works locally without a server or account. Start with a toner checkout to see the count move from 3 to 2 and trigger the restock flag. The asset workflow exports a sample CSV; the original workflow generated an Excel workbook for import.

## VBA sample for Windows Excel and Word

1. In desktop Excel for Windows, save a new blank macro-enabled workbook (`.xlsm`) in a local test folder.
2. Open the VBA editor and import `samples/EmployeeNoticeDemo.bas` into that workbook.
3. Run `GenerateFictionalNotices` if Excel permits macros for your test workbook. Do not change organization-wide macro policy.
4. Look for two `.docx` files in the timestamped `FictionalNotices_*` subfolder. This standalone example creates both notices from hardcoded fictional inputs; the original workflow consumed HR workbook rows and templates.

The browser recreation is independent of the VBA. The VBA uses Windows Word automation and is not intended to run in Excel for Mac or Excel for the web. Desktop Office execution was not verified here.
