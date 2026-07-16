# YaruKoto - フロントエンド

> PCでもスマホでも、迷わない管理。

## 概要

タスク管理アプリ「YaruKoto」のフロントエンドです。
HTML / CSS / JavaScriptで実装しています。

## バックエンドリポジトリ

https://github.com/imochizukirecruit-crypto/yarukoto

## ローカル環境での起動方法

### 必要環境
- Google Chrome
- バックエンド（yarukoto）が起動済みであること

### 起動手順

```bash
# 1. リポジトリをクローン
git clone https://github.com/imochizukirecruit-crypto/yarukoto-front.git
cd yarukoto-front

# 2. login.htmlをChromeで開く
# Chromeのアドレスバーに以下を入力
# C:\Users\（ユーザー名）\yarukoto-front\login.html
```

### テスト用アカウント
| 項目 | 内容 |
|---|---|
| ログインID | admin |
| パスワード | password123 |

## アプリケーションのデモ

### ログイン画面
![ログイン画面](docs/login.png)

### トップページ
![トップページ](docs/top.png)

### タスク一覧画面
![タスク一覧画面](docs/tasks.png)

### タスク詳細画面
![タスク詳細画面](docs/task-detail.png)

### タスク登録画面
![タスク登録画面](docs/task-new.png)

### タスク編集画面
![タスク編集画面](docs/task-edit.png)

## 画面一覧

| ファイル名 | 画面名 |
|---|---|
| login.html | ログイン画面 |
| top.html | トップページ |
| tasks.html | タスク一覧画面 |
| task-detail.html | タスク詳細画面 |
| task-new.html | タスク登録画面 |
| task-edit.html | タスク編集画面 |

## 使用技術

| カテゴリ | 技術 |
|---|---|
| フロントエンド | HTML / CSS / JavaScript |
| API通信 | Fetch API |
| 認証状態管理 | sessionStorage |