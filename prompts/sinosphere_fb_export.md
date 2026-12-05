# LangMap Facebook グループの投稿を JSON に書き出す（Claude in Chrome 用の指示書）

この指示書の内容をそのまま Claude in Chrome に渡してください。
（正本はリポジトリの `prompts/sinosphere_fb_export.md`。書き出した JSON の取り込み方は `sinosphere/GUIDE.md` §2。）

---

## やること

Facebook グループ「LangMap」 https://www.facebook.com/groups/29019680361024843 にある
**グループ管理者（Jounlai Cho）本人の投稿**を、すべて JSON ファイル1つに書き出してダウンロードしてください。
他のメンバーの投稿、コメント、シェアだけの投稿は対象外です。

## 手順

1. 新しいタブで上のグループ URL を開く。並び順が選べるなら「新しい投稿」にする。
2. ページを下までスクロールし、本人の投稿をすべて読み込む。新しい投稿が出なくなるまで続ける。
3. 各投稿について、次を集める。
   - **元投稿の URL**: 投稿の日時リンクから取る。`https://www.facebook.com/groups/29019680361024843/posts/<数字>/` の形。
   - **投稿日と時刻**: 日時リンクにマウスを乗せると出る正確な日時。`YYYY-MM-DD` と `HH:MM`（日本時間）。
   - **本文の全文**: 「もっと見る / See more」を必ず開いてから取る。
     - 段落の区切り（空行）と改行はそのまま残す。
     - 見出し（`#`、`##`）、箇条書き（`* `）、引用（`> `）、太字（`**…**`）、斜体（`*…*`）は、表示どおりの Markdown で書く。
     - 絵文字（👇 🗺️ など）も含め、本文を省略・要約・言い換えしない。
   - **画像**: 投稿に付いている画像を、表示順にすべて。
     - 各画像は写真ビューアで開き、一番大きいサイズの画像 URL（`https://scontent…fbcdn.net/…` の形）を取る。
     - サムネイルの小さい URL は使わない。
4. 集めたものを下の形式の JSON にして、`langmap_fb_posts.json` という名前でダウンロードする。
   ページ上の JavaScript で `Blob` を作り、`<a download>` をクリックしてダウンロードさせてかまわない。
5. 最後に、書き出した投稿の件数と、取れなかった投稿や画像があればその一覧を報告する。

## JSON の形式

```json
{
  "group": "https://www.facebook.com/groups/29019680361024843",
  "exported_at": "2026-12-06T15:00:00+09:00",
  "posts": [
    {
      "url": "https://www.facebook.com/groups/29019680361024843/posts/1234567890/",
      "date": "2026-12-05",
      "time": "21:40",
      "text": "# Title\n* first point\n* second point\n* third point\n\n👇Here is the longer story.\n\n## Section\n\nBody paragraph...",
      "images": [
        "https://scontent-nrt1-1.xx.fbcdn.net/v/....jpg?...",
        "https://scontent-nrt1-1.xx.fbcdn.net/v/....jpg?..."
      ]
    }
  ]
}
```

- `posts` は新しい順。
- 画像がない投稿は `"images": []`。
- 本文が取れなかった投稿も、`url` と `date` だけ入れて `"text": ""` で残す（あとで確認するため）。

## 注意

- 投稿・コメント・リアクション・設定変更など、グループに何かを書き込む操作は一切しない。読むだけ。
- 確認ダイアログが出そうな操作はしない。
- ログインが切れている、グループが開けないなどで進めないときは、無理に続けずにその時点で報告する。
