# 📊 Project Overview

This is a **no-code, no-setup, $0 cost project** where you turn a raw CSV file into a live, interactive dashboard using only natural-language prompts inside **Claude.ai**. Everything happens in your browser — no terminal, no IDE, no installations! 💻✨

---

## 🏗️ Architecture / How It Works

The entire project follows a simple loop:
<img width="1176" height="369" alt="" src="https://learn.nextwork.org/projects/static/ai-claude-artifacts/diagram-showing-the-artifacts-loop-prompt-render-iterate-publish-a-shareable-link1776883390167.webp" />

* **Prompt ✍️** $\rightarrow$ You type a natural-language instruction into Claude.ai's chat.
* **Render 🎨** $\rightarrow$ Claude generates code (HTML or React) and displays it as a live, interactive **Artifact** in the side panel.
* **Iterate 🔄** $\rightarrow$ You send follow-up prompts to refine the artifact — Claude updates it in place (with version history).
* **Publish 🚀** $\rightarrow$ You publish the finished artifact to a shareable public URL.

> 💡 **Note:** There's no backend, no database, no deployment pipeline. Claude.ai acts as your IDE, renderer, and hosting platform all in one. The dashboard uses React and Recharts under the hood, but Claude writes all the code for you! 🧠

---

## 🗺️ Step-by-Step Walkthrough (Summary)

### 🏁 Step 0 — Before We Start

Reflect on what you're about to build. No action needed beyond answering the reflection task. 🤔

### 🔐 Step 1 — Get Your Claude.ai Account Ready

* Sign into or create a free account at [claude.ai](https://claude.ai). 🌐
* Start a new conversation (default Claude Sonnet model is fine). 💬
* Confirm **Artifacts** is enabled in your settings under *Capabilities* or *Feature Preview*. ⚙️

**Test prompt to confirm Artifacts works:**

```text
Show me a red square as an artifact.

```

> 🔴 If a red square appears in the side panel to the right of your chat, you're good to go!

### 🎨 Step 2 — Build Your First Artifact

* Prompt Claude to generate a simple HTML greeting card as an artifact. ✉️
* Toggle between **Preview** and **Code** views in the artifact panel. 🔍
* Send a follow-up prompt to change the background color and greeting text $\rightarrow$ the artifact updates in place with a version selector! 🔄

*This step teaches you the core prompt $\rightarrow$ render $\rightarrow$ iterate loop.*

### 📊 Step 3 — Build an Interactive CSV Dashboard

This is the main event! 🛒 You paste this sample spending CSV into Claude:

```csv
date,category,amount_usd,notes
2026-01-04,Food,42.80,Groceries
2026-01-07,Transport,18.50,Subway pass top-up
2026-01-09,Subscriptions,9.99,Streaming
2026-01-12,Entertainment,24.00,Movie night
2026-01-15,Utilities,78.40,Electricity
2026-01-18,Food,31.20,Groceries
2026-01-22,Transport,12.75,Rideshare
2026-01-26,Food,58.10,Dinner out
2026-01-29,Subscriptions,14.99,Cloud storage
2026-02-02,Utilities,64.20,Internet
2026-02-05,Food,46.30,Groceries
2026-02-08,Entertainment,32.00,Concert ticket
2026-02-11,Transport,22.40,Rideshare
2026-02-14,Food,72.00,Restaurant
2026-02-17,Subscriptions,9.99,Streaming
2026-02-20,Food,38.90,Groceries
2026-02-23,Utilities,55.80,Electricity
2026-02-26,Entertainment,18.50,Streaming rental
2026-03-01,Transport,18.50,Subway pass top-up
2026-03-04,Food,44.60,Groceries
2026-03-07,Subscriptions,14.99,Cloud storage
2026-03-10,Entertainment,28.00,Game pass
2026-03-13,Food,33.10,Groceries
2026-03-16,Utilities,81.20,Electricity
2026-03-19,Transport,15.00,Rideshare
2026-03-22,Food,52.40,Dinner out
2026-03-25,Entertainment,40.00,Event ticket
2026-03-28,Food,36.20,Groceries
2026-03-30,Subscriptions,9.99,Streaming

```

Then you prompt Claude to build a full interactive dashboard. Your prompt should ask for:

* 📋 **Summary tiles** (total spend, average, category breakdowns)
* 📊 **Monthly bar chart**
* 🥧 **Category pie chart**
* 🖱️ **Hover tooltips** for interactivity
* 🛠️ Built with **React** and **Recharts**

**Example prompt structure:**

```text
Here is my spending data as a CSV. Build me an interactive React dashboard using Recharts as an artifact. Include:
- Summary tiles showing total spend, average transaction, and number of transactions
- A monthly bar chart breaking down spending by month
- A category pie chart
- Hover tooltips on all charts

[paste the CSV above]

```

### 🪄 Step 4 — Iterate with Follow-Up Prompts

You send **3 follow-up prompts** (in the same conversation) to polish the dashboard:

1. **Custom color palette:** 🎨
```text
Change the dashboard color palette to [your preferred colors, e.g., navy blue, coral, mint green].

```


2. **Category filter dropdown:** 🔽
```text
Add a single dropdown at the top of the dashboard that filters every chart by category. Include an "All" option.

```


3. **Dark/Light mode toggle:** 🌓
```text
Add a dark/light mode toggle button at the top of the dashboard.

```



*Each time, the artifact updates in place and you can use the version selector to compare iterations!*

---

## 💎 Secret Mission — Publish & Share Your Dashboard

* Open your finished dashboard artifact. 📊
* Use Claude's built-in **Publish** and **Copy Link** feature. 🔗
* Test the public link in an incognito/new browser window. 🕵️‍♂️
* Share it on LinkedIn, your portfolio, etc.! 🚀

---

## 🗑️ Clean Up

**No cleanup required** — everything runs on Claude's free tier with no ongoing costs. You can keep, pause, or delete the chat from Claude's sidebar whenever you want. 💸❌

---

## ⚡ Quick Reference: All Prompts You'll Use

| Step | Prompt Purpose |
| --- | --- |
| **Step 1** | Test artifact: `Show me a red square as an artifact.` |
| **Step 2** | Create an HTML greeting card artifact |
| **Step 2** | Follow-up to change background + greeting text |
| **Step 3** | Paste CSV + ask for React/Recharts interactive dashboard |
| **Step 4** | Apply custom color palette |
| **Step 4** | Add category filter dropdown |
| **Step 4** | Add dark/light mode toggle |
| **Secret Mission** | Use **Publish** and **Copy Link** *(UI button, not a prompt)* |

---

## 🎯 Who Is This For?

This is perfect for you, **Fardin** — it's a pure AI interaction + prompt engineering project with zero setup overhead. You'll practice the iterative prompting workflow that's foundational to everything from Claude Code to building full AI apps. 💪🔥

---

Your full step-by-step instructions with screenshots, troubleshooting tips, and reflection tasks are all in the project — scroll through each step to follow along! Want me to take you to a specific step to get started? 👇
