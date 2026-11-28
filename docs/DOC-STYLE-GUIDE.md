# Sri Comforts editor documentation style guide

Use this guide to write English-language help for Sri Comforts marketing editors who update the website at `/admin`. Follow the Shopify Help Center’s task-focused structure and use Shopify’s Polaris content guidance for voice and wording. The headings, Markdown callouts, and publishing behavior below are Sri Comforts conventions.

## Voice and tone

- Write in plain English. Speak directly to the editor as “you” or “your.” In steps, the verb is enough: “Click **Save**,” not “You should click **Save**.”
- Use active voice, short sentences, and short paragraphs. Use natural contractions such as “you’re” and “can’t.” Explain unfamiliar terms only when editors need them to do the work.
- Be friendly without being chatty. Skip jokes, exclamation marks, and marketing copy. Don’t say “just” or “simply”: what’s familiar to you might be new to the editor.
- Be calm and specific when something goes wrong. Name what the editor sees and give them a next action. Don’t blame the editor or promise a fix you can’t verify.

**Instead of:** “Easily leverage the CMS to deploy fresh content.”

**Write:** “You can change the projects headline in the website admin.”

**When something goes wrong:** “If you can’t save the image, check that you’ve filled in **Alt text**.”

Shopify’s voice and content guidance favors clear, practical language and adjusts tone to the situation.[1][2]

## Structure a how-to article

| Part | What to write | Example |
| --- | --- | --- |
| Title | Name one task with a verb and a specific object. | Edit the home page |
| Introduction | In one sentence, tell editors what they can do and where the change applies. | You can change the projects headline on the Sri Comforts home page. |
| Before you begin | Include only what editors must have or do first, such as access or approved copy. Skip this section if there’s nothing to prepare. | Have the approved projects headline ready. |
| Steps | Start from a known screen and number the required actions. | In the sidebar, click **Home page**. |
| Expected result | Say what changes and where editors can verify it. Use a short paragraph after the steps, or a heading such as “Check your changes” if verification takes more than one action. | The new headline appears above the project cards on the public home page. |
| Troubleshooting | Add this only for likely problems. Name the symptom, give the first check, and say whom to contact if there’s no editor-side fix. | **The headline hasn’t changed:** Refresh the public home page. If you still see the old text, reopen **Home page** in the admin to check whether the new text was saved. |
| Related | End with one to three links that help with the next likely task. Use the article title or another descriptive link label, not “click here.” | Link to “Edit the project showcase” if that article exists. |

Shopify’s page-editing help uses task headings and numbered procedures. Its login troubleshooting guide organizes fixes by symptom.[4][6]

## Write numbered steps

1. Put one action in each step. Start with an imperative verb such as **Open**, **Click**, **Select**, or **Enter**. If a location matters, put it first, then give the command: “In the sidebar, click **Home page**.”
2. Bold only the exact on-screen label, including its capitalization and punctuation. Keep the verb, generic control name, and sentence punctuation outside the bold: “Click the **Intro sections** tab.” Don’t bold what the editor types.
3. Give the location the first time it’s needed. If a menu must be opened before an item can be clicked, make those separate steps. Don’t rely on position or color alone, such as “Click the blue button on the right.”
4. Put an immediate result after the action that causes it, in the same numbered item. Include it only if it helps the editor know what to do next. Put the overall result after the list, without a number.
5. Mark an optional action with “Optional:” at the start of its step. If it’s a separate workflow, link to it instead of branching the main procedure.

**Example:**

1. In the sidebar, click **Home page**. The home page editor opens.
2. Click the **Intro sections** tab.
3. Enter the new headline in **Projects section: headline**.
4. Click **Save**.

The new headline appears above the project cards on the public home page.

Shopify’s Help Center uses verbs such as “click,” “select,” and “enter” and bolds UI labels in procedures. It often names the starting point with “From your Shopify admin”; for Sri Comforts, name the relevant area of the admin, such as the sidebar. Follow Polaris guidance to break a longer task into individual actions even when a Help Center example combines them.[2][4][5]

## Format headings, lists, tables, and callouts

- **Headings:** Use one `#` title, `##` for sections, and `###` for subsections. Write short, descriptive headings in sentence case without a trailing period. A question in an FAQ keeps its question mark. Use “Replace a project photo,” not “Photo Management.”[3]
- **Lists:** Use numbers for actions in order and bullets for items that can be read in any order. Keep items parallel. For example, a “Before you begin” list can have two noun phrases: “Approved headline” and “Project photo.” End procedural steps with periods. If every bullet is a single sentence or fragment, omit the final periods. If any bullet has multiple sentences, punctuate every item.[3]
- **Tables:** Use a table when an editor needs to look up or compare the same details across several items, such as “Field” and “Where it appears.” Keep cells short. Use bullets for simple lists and numbered steps for procedures. Shopify’s file-management article uses tables for file requirements and available editing actions.[5]
- **Callouts:** Use a plain Markdown blockquote with a bold lead word and colon. Keep it short. Put **Warning** and **Important** before the action they affect. Keep required actions in the numbered list. Leave out callouts that repeat the surrounding text. The labels below adapt Shopify Help Center’s separate notes, tips, and cautions to plain Markdown.[4][5]

| Lead word | Use it for |
| --- | --- |
| Note | Context or an exception that might surprise the editor |
| Tip | An optional shortcut or practical suggestion |
| Warning | A risk of losing content, breaking a page, or exposing information |
| Important | A requirement or consequence the editor needs to know before continuing |

```markdown
> **Note:** Changes to **Shared sections** can appear on both the home page and the About page.

> **Tip:** Use the project name in the image filename so you can find it later.

> **Warning:** Deleting an image can leave a blank space on pages that use it. Replace it on those pages before you delete it.

> **Important:** Review your changes before you click **Save**. Saving publishes them to the public website.
```

## Name things consistently

- **Product and places:** Write “Sri Comforts” for the company, “website admin” for the editing area, and “public website” for what visitors see. Use “Payload CMS” only if you need to name the software. Format the admin path as `/admin`.
- **Screen labels and prose:** Write “the home page” for the public page and **Home page** for the sidebar item. Copy labels exactly, even if they don’t follow sentence case: **Media Library**, **Blog articles**, **Alt text**. Don’t alternate between “blog post” and “blog article” for the same item.[3]
- **Actions:** Use **click** for a button, link, tab, or sidebar item (“Click **Save**”); **select** for a choice, checkbox, or file (“Select an image for **Photo**”); and **enter** for text or a value (“Enter a description in **Alt text**”). Use **log in** as a verb (“Log in to the website admin”).[4][5][6]
- **Save vs. publish:** Write “Click **Save**” for the button and “Saving publishes your changes to the public website” for the effect. Content edits go live when saved; there’s no separate draft or publishing step. Don’t write “Click **Publish**” unless a button with that exact label exists in the workflow you’ve verified. Don’t promise the public page refreshes instantly.

## Words to avoid

These alternatives are for prose. Don’t rename on-screen labels to make them fit the guide.

| Avoid | Prefer |
| --- | --- |
| utilize, leverage | use |
| navigate to the backend | open the website admin |
| modify the record | edit the article, page, or image |
| media asset | image, if that’s what you mean |
| deploy your changes | save your changes, then explain if they go live |
| slug | part of the page’s web address; keep **Slug** if that’s the field label |
| just, simply, easily | omit; start with the action |
| click here | name the destination, such as “Add an image” |

## Reusable templates

Copy the Markdown for the article type you need. Replace the bracketed text and remove optional sections that don’t help. Use working links, not placeholder destinations, in finished docs.

### Task article

Use for one outcome. Example title: “Edit the home page.”

```markdown
# [Verb + specific task]

[One sentence about what you can change and where it appears.]

## Before you begin

[What the editor needs first. Omit if there’s no prerequisite.]

## Steps

1. In the sidebar, click **[Exact label]**.
2. Enter [what to type] in **[Exact field label]**.
3. Click **[Exact button label]**.

[What changes and where to check it.]

## Troubleshooting

**[Symptom]:** [First check or fix. Say when to ask for help.]

## Related

- [Specific next task](relative-link)
```

### Concept article

Use to explain what something is and when it matters. Example: “About shared sections” opens with “Shared sections are parts of the website you edit in one place and can see on more than one page.”

```markdown
# About [concept]

[Define the concept in one or two sentences.]

## Where it appears

[Name the affected pages or editors. Give one concrete example.]

## What you can change

[Explain the useful choices or limits. Link to procedures instead of repeating them.]

## Related

- [Task that uses this concept](relative-link)
```

### Reference or FAQ article

Use for facts editors look up or questions they ask repeatedly. Example: “When do blog edits go live?” Answer: “Saving a blog article publishes your changes. There’s no separate publishing step.”

```markdown
# [Topic] reference

[Say what you can look up here. For an FAQ-only article, use “[Topic] FAQ” as the title.]

## Fields

| Field | What to enter | Where it appears |
| --- | --- | --- |
| **[Exact field label]** | [Value or format] | [Page or location] |

## [Question editors actually ask?]

[Answer in the first sentence. Add an exception or a link only if useful.]

## Related

- [Task that uses this reference](relative-link)
```

Use just the table for a short field reference. For an FAQ-only article, omit the table and repeat the question headings as needed.

### One-page quick start

Use for a new editor’s first update. Example title: “Make your first website update.” Choose one small, approved change, such as updating the projects headline.

```markdown
# Make your first website update

[What you’ll change and where you’ll see it.]

## Before you begin

[Admin access, approved content, and any publishing precaution.]

## Steps

1. Open the website admin at `/admin`.
2. Log in with your editor account.
3. In the sidebar, click **[Exact label]**.
4. Enter [approved change] in **[Exact field label]**.
5. Click **Save**.

[Name the public page and the exact change the editor should see.]

## Get help

[First check if the change doesn’t appear, and whom to contact if that doesn’t help.]

## Related

- [Most useful next task](relative-link)
```

Add any navigation steps an editor needs to reach the field. Keep the quick start to one page; link to other tasks rather than adding them here.

## Review checklist

- [ ] The title names the task or topic, and the introduction tells editors why they’re here.
- [ ] The article uses short, direct English, addresses the editor as “you,” and avoids jargon and filler.
- [ ] Each numbered step gives one action. The sidebar path and bold labels match what an editor sees in `/admin`.
- [ ] Prerequisites and risks appear before the relevant action. The article says whether saving affects the public website.
- [ ] The expected result says where to check the change. Troubleshooting, if included, gives a specific next step.
- [ ] Headings are in sentence case, callouts use plain Markdown, and descriptive links work.
- [ ] Someone has followed the steps with an editor account in a safe environment and confirmed the result.

## Sources

1. Shopify Polaris content guidance: [Voice and tone](https://shopify.dev/docs/apps/design/content/voice-and-tone).
2. Shopify Polaris content guidance: [Content](https://shopify.dev/docs/apps/design/content), including plain language and writing for action.
3. Shopify Polaris content guidance: [Grammar and mechanics](https://shopify.dev/docs/apps/design/content/grammar-and-mechanics), including headings, capitalization, links, and lists.
4. Shopify Help Center: [Creating and editing pages](https://help.shopify.com/en/manual/online-store/add-edit-pages), for task headings, numbered steps, and exact UI labels.
5. Shopify Help Center: [Uploading and managing files](https://help.shopify.com/en/manual/shopify-admin/productivity-tools/file-uploads), for tables, notes, tips, and cautions.
6. Shopify Help Center: [Troubleshooting Shopify account login](https://help.shopify.com/en/manual/your-account/logging-in/troubleshooting-login), for symptom-based help and escalation.
