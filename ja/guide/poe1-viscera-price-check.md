# POE1 Covens：臓器（Viscera）の価格チェックとトレード検索

> Canonical: https://mirror.kalandraeye.com/ja/guide/poe1-viscera-price-check.html
> Language: ja

臓器（Viscera）はPOE1の3.30 Covensで追加されたアイテムです。Mirrorでゲーム内から価格を調べたり、Mirror Marketで部位・ベース・モッドの数値を指定して検索したりできます。

掲載画像は英語版の画面です。操作手順のボタン名も英語UIに合わせています。

## 部位・ベース・固定モッドを確認する

- **部位**：Head、Arm、Body、Legの4種類です。マーケットではそれぞれ別のカテゴリになっています。
- **ベース**：Soldier's Head、Artificial Appendage、Galvanic Tentacleなどのアイテム名です。
- **固定モッド（Implicit）**：そのベースに対応する効果です。ベース名に加えて、ティアと数値も確認します。

ベースと固定モッドの例です。

| ベース | カテゴリ | 固定モッドの例 |
|---|---|---|
| Soldier's Head（兵士の頭部） | Head Viscera | アーマーが23%増加 |
| Artificial Appendage（人工の肢） | Arm Viscera | アタックの効果範囲が17%増加 |
| Galvanic Tentacle（電気を帯びた触手） | Leg Viscera | 雷耐性 +27% |

**同じベースでも、ティアによって固定モッドの効果が変わることがあります。** Galvanic Tentacleは低・中ティアでは雷耐性 +14–18%、+22–28%ですが、高ティアでは**雷耐性の最大値 +2–3%**になります。固定モッドはベースに紐づいているため、標準では部位と実際の固定モッドで検索し、ベースは指定しません。

各ティアの効果と範囲は[PoEDBの臓器一覧](https://poedb.tw/jp/Viscera)で確認できます。

![Artificial Appendageの価格チェック画面。Arm Visceraの部位と、アタックの効果範囲17%増加の固定モッドが表示されている](https://mirror.kalandraeye.com/shots/guides/poe1-viscera/en/price-appendage.webp)

上部がベース名、その下のArm Visceraがカテゴリです。青い行に現在の固定モッドが表示されます。

## ゲーム内で価格を調べる

1. Mirrorを起動し、**POE1・International・Covens**を選びます。
2. ゲーム内で臓器にカーソルを合わせ、`Ctrl` + `E`を押します。
3. ベース、カテゴリ、読み取った固定モッドが表示されます。ベースは初期状態では選択されません。部位と固定モッドで検索し、モッドの現在値が下限になります。
4. 条件を確認し、**Search**を押します。

Galvanic Tentacleで雷耐性の下限が**27**の場合、標準の条件ではベースを限定せず、雷耐性27%以上のLeg Visceraを検索します。

低い数値の臓器も含めたい場合は、下限を27から22に下げて再検索します。アイテムレベルは、必要なときに追加で指定できます。

![Galvanic Tentacleの価格チェック画面。Leg Visceraと雷耐性27%、下限27が表示されている](https://mirror.kalandraeye.com/shots/guides/poe1-viscera/en/price-galvanic.webp)

画像のベース選択状態は旧仕様です。現在の標準検索は部位と固定モッドのみを使います。total Elemental Resistanceは集計条件で、別の固定モッドではありません。

## 現在の条件をMirror Marketに渡す

価格チェック画面の **Mirror** を押すと、現在の部位と選択したモッド条件を[Mirror Market](https://trade.kalandraeye.com/)に引き継げます。そこで数値や予算を調整できます。

検索中はMirrorのクライアントを起動しておいてください。

## マーケットで手動検索する

ここでは、**雷耐性27%以上、予算30カオスのGalvanic Tentacle**を探します。

### 1. ゲーム・リーグ・部位を選ぶ

画面上部で **POE1 → International → Covens** を選びます。

カテゴリの **League items → Any Viscera** を開き、**Leg Viscera**を選びます。ほかの部位を探す場合はHead、Arm、Bodyを選んでください。

### 2. 必要な場合だけベースを指定する

標準の検索条件では **Any Base** のままで構いません。ベースを限定する場合は、左側の **Base** を開き、**Galvanic Tentacle**を検索して選びます。下の画像は、この任意の操作例です。

![League items、Any Viscera、Leg Visceraを選択し、ベース候補からGalvanic Tentacleを探している画面](https://mirror.kalandraeye.com/shots/guides/poe1-viscera/en/market-base.webp)

ベースの候補は選択した部位に絞られます。英語UIではGalvanic Tentacleと入力します。

### 3. 固定モッドと下限を追加する

1. **All official stats**を開きます。見当たらない場合は、モッドグループの **…（More kinds of modifier）** を展開します。
2. 選択画面の右側にあるソースを **Implicit** にします。
3. Lightning Resistanceで検索し、**+#% to Lightning Resistance**を選びます。
4. 追加された条件の **min** に **27** を入力します。

ベースを選ぶだけでは、モッドの数値条件は追加されません。この欄で指定します。最大耐性のティアを探す場合は、**+#% to maximum Lightning Resistance**を選び、対応する下限を入力します。

![ソースをImplicitにしたモッド選択画面。Lightning Resistanceとmaximum Lightning Resistanceが別項目になっている](https://mirror.kalandraeye.com/shots/guides/poe1-viscera/en/market-implicit.webp)

アイテムの実際の効果に合う項目を選びます。雷耐性と雷耐性の最大値は別の条件です。

### 4. 予算を設定して検索する

価格の上限を **30**、通貨を **Chaos Orb Equivalent** に設定し、**Search**を押します。

ベースも指定した場合の条件は、**Leg Viscera + Galvanic Tentacle + 雷耐性27%以上 + 30カオス相当以下**です。

![検索条件の設定例。Galvanic Tentacle、雷耐性の下限27、価格の上限30カオス相当を指定している](https://mirror.kalandraeye.com/shots/guides/poe1-viscera/en/market-query.webp)

ベース、固定モッドの下限、予算を指定した検索フォームです。

---

**関連ガイド：** [Path of Exileの始め方と便利なツール](https://mirror.kalandraeye.com/ja/guide/international-starter.html) · [価格チェックの使い方（英語）](https://mirror.kalandraeye.com/en/guide/price-check.html)
