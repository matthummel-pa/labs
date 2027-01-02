# Analytics

GA4, loaded only after the visitor accepts (Consent Mode v2, basic). Set `PUBLIC_GA_ID` to turn it on.
Data is sent only from the `SITE_URL` hostname. Global Privacy Control counts as a decline.

| Event | When | Parameters |
|---|---|---|
| `tool_click` | A free tool is opened | `item_name`, `section`, `link_url` |
| `product_preview_click` | A paid product preview is opened | `item_name`, `section`, `link_url` |
| `project_click` | Demo, docs, source or title on a project | `item_name`, `link_type`, `section`, `link_url` |
| `marketing_site_click` | A link to matthummel.com | `item_name`, `section`, `link_url` |
| `content_click` | Guides, docs, training, posts, repos | `item_name`, `section`, `link_url` |
| `contact_click` | Email or phone | `method`, `section` |
| `social_click` | A social profile | `item_name`, `section` |
| `nav_click` | Menu or chip navigation | `item_name`, `section` |
| `copy_command` | A starter command is copied | `item_name` |
| `tool_use` | An answer is changed in the calculator or checklist. The value is never sent | `item_name` |
| `section_view` | A section reaches mid-screen, once per page | `section` |

Commenter names, email addresses, phone numbers and typed values are never sent.
