import test from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { createRequire } from "node:module";
import { kanaToRomaji, tokensToRomaji, applyRuby, tokenizeWithRuby } from "./kana.mjs";

const require = createRequire(import.meta.url);
let kuromojiTk = null;
try {
  const kuromoji = require("kuromoji");
  const dicPath = path.join(path.dirname(require.resolve("kuromoji/package.json")), "dict");
  kuromojiTk = await new Promise((ok, ng) => kuromoji.builder({ dicPath }).build((e, t) => (e ? ng(e) : ok(t))));
} catch {
  // kuromoji 未安裝時略過整合測試
}

test("kanaToRomaji: 基本假名、拗音、外來語音與長音", () => {
  assert.equal(kanaToRomaji("あいうえお"), "aiueo");
  assert.equal(kanaToRomaji("アイウエオ"), "aiueo");
  assert.equal(kanaToRomaji("かきくけこ"), "kakikukeko");
  assert.equal(kanaToRomaji("さしすせそ"), "sashisuseso");
  assert.equal(kanaToRomaji("たちつてと"), "tachitsuteto");
  assert.equal(kanaToRomaji("きゃきゅきょ"), "kyakyukyo");
  assert.equal(kanaToRomaji("しゃしゅしょしぇ"), "shashushoshe");
  assert.equal(kanaToRomaji("ちゃちゅちょちぇ"), "chachuchoche");
  assert.equal(kanaToRomaji("じゃじゅじょじぇ"), "jajujoje");
  assert.equal(kanaToRomaji("ファフィフェフォ"), "fafifefo");
  assert.equal(kanaToRomaji("ティディトゥドゥ"), "tiditudu");
  assert.equal(kanaToRomaji("ヴァヴィヴェヴォ"), "vavivevo");
  assert.equal(kanaToRomaji("スーパースター"), "suupaasutaa");
  assert.equal(kanaToRomaji("うっせぇわ"), "usseewa");
});

test("kanaToRomaji: ん 在母音與 y 前面加上撇號 n'", () => {
  assert.equal(kanaToRomaji("れんあい"), "ren'ai");
  assert.equal(kanaToRomaji("レンアイ"), "ren'ai");
  assert.equal(kanaToRomaji("しんえん"), "shin'en");
  assert.equal(kanaToRomaji("あんい"), "an'i");
  assert.equal(kanaToRomaji("かんう"), "kan'u");
  assert.equal(kanaToRomaji("ほんお"), "hon'o");
  assert.equal(kanaToRomaji("こんや"), "kon'ya");
  assert.equal(kanaToRomaji("しんや"), "shin'ya");
  assert.equal(kanaToRomaji("きんようび"), "kin'youbi");
  assert.equal(kanaToRomaji("ほんや"), "hon'ya");
  // 子音或詞尾不加撇號
  assert.equal(kanaToRomaji("あんない"), "annai");
  assert.equal(kanaToRomaji("でんわ"), "denwa");
  assert.equal(kanaToRomaji("かんじ"), "kanji");
  assert.equal(kanaToRomaji("しんぱい"), "shinpai");
  assert.equal(kanaToRomaji("ほん"), "hon");
});

test("kanaToRomaji: ヶ 與 ヵ 不會變成未定義的 ゖ／ゕ", () => {
  assert.equal(kanaToRomaji("ヶ"), "ka");
  assert.equal(kanaToRomaji("ヵ"), "ka");
  assert.equal(kanaToRomaji("一ヶ月"), "一ka月");
  assert.equal(kanaToRomaji("3ヵ月"), "3ka月");
  assert.ok(!kanaToRomaji("一ヶ月・三ヵ月").includes("ゖ"));
  assert.ok(!kanaToRomaji("一ヶ月・三ヵ月").includes("ゕ"));
});

test("kanaToRomaji: 促音 っ 在子音、ch、母音與詞尾的處理", () => {
  assert.equal(kanaToRomaji("きっと"), "kitto");
  assert.equal(kanaToRomaji("ロック"), "rokku");
  assert.equal(kanaToRomaji("まっちゃ"), "matcha");
  assert.equal(kanaToRomaji("こっち"), "kotchi");
  // 母音前的促音不重複母音
  assert.equal(kanaToRomaji("っあ"), "a");
  assert.equal(kanaToRomaji("あっあ"), "aa");
  assert.equal(kanaToRomaji("えっえ"), "ee");
  assert.equal(kanaToRomaji("あっ!"), "a!");
  assert.equal(kanaToRomaji("えっ"), "e");
});

test("tokensToRomaji: 助詞は／へ／を、標點與詞間黏合規則", () => {
  const tokens = [
    { surface_form: "私", pos: "名詞", reading: "ワタシ" },
    { surface_form: "は", pos: "助詞", reading: "ハ" },
    { surface_form: "最強", pos: "名詞", reading: "サイキョウ" },
    { surface_form: "へ", pos: "助詞", reading: "ヘ" },
    { surface_form: "夢", pos: "名詞", reading: "ユメ" },
    { surface_form: "を", pos: "助詞", reading: "ヲ" },
    { surface_form: "見", pos: "動詞", reading: "ミ" },
    { surface_form: "て", pos: "助詞", pos_detail_1: "接続助詞", reading: "テ" },
    { surface_form: "いる", pos: "動詞", pos_detail_1: "非自立", reading: "イル" },
    { surface_form: "！", pos: "記号", reading: "！" }
  ];
  assert.equal(tokensToRomaji(tokens), "watashi wa saikyou e yume o mite iru!");
});

test("tokensToRomaji: 跨詞促音（笑っ｜て、待っ｜てる、なっ｜ちゃっ｜て）與片假名中點", () => {
  assert.equal(kanaToRomaji("アイ・アイ・ア"), "ai ai a");
  assert.equal(tokensToRomaji([
    { surface_form: "笑っ", pos: "動詞", reading: "ワラッ" },
    { surface_form: "て", pos: "助詞", pos_detail_1: "接続助詞", reading: "テ" },
    { surface_form: "も", pos: "助詞", reading: "モ" }
  ]), "waratte mo");
  assert.equal(tokensToRomaji([
    { surface_form: "待っ", pos: "動詞", reading: "マッ" },
    { surface_form: "てる", pos: "動詞", pos_detail_1: "非自立", reading: "テル" }
  ]), "matteru");
  assert.equal(tokensToRomaji([
    { surface_form: "なっ", pos: "動詞", reading: "ナッ" },
    { surface_form: "ちゃっ", pos: "動詞", pos_detail_1: "非自立", reading: "チャッ" },
    { surface_form: "て", pos: "助詞", pos_detail_1: "接続助詞", reading: "テ" }
  ]), "natchatte");
  // 獨立感動詞「あっ」不跨詞借子音
  assert.equal(tokensToRomaji([
    { surface_form: "あっ", pos: "感動詞", reading: "アッ" },
    { surface_form: "待っ", pos: "動詞", reading: "マッ" },
    { surface_form: "て", pos: "助詞", pos_detail_1: "接続助詞", reading: "テ" }
  ]), "a matte");
});

test("applyRuby: 漢字括號讀音標記替換為假名（含混合文字與英文 ruby）", () => {
  assert.equal(applyRuby("模(かたど)る"), "かたどる");
  assert.equal(applyRuby("一ヶ月（いっかげつ）の夢"), "いっかげつの夢");
  assert.equal(applyRuby("(Two-Sided) 歌"), "(Two-Sided) 歌");
  assert.equal(applyRuby("今に見てろこのluv(ラヴ)"), "今に見てろこのラヴ");
  assert.equal(applyRuby("人か悪魔か（どちら）が滅ぶまで"), "どちらが滅ぶまで");
  assert.equal(applyRuby("悪魔ゲーム（こんなこと）を？"), "こんなことを？");
  // 和聲括號不是 ruby，不可誤替
  assert.equal(applyRuby("Give Love　花は満ちて(ギラギラ)"), "Give Love　花は満ちて(ギラギラ)");
  assert.equal(applyRuby("キレイないい子でしょう（ねえ）"), "キレイないい子でしょう（ねえ）");
});

test("tokensToRomaji: 小假名／詞首促音預先合併修復斷裂拗音", () => {
  // うっせ|ぇわ
  assert.equal(tokensToRomaji([
    { surface_form: "うっせ", pos: "動詞", reading: "ウッセ" },
    { surface_form: "ぇわ", pos: "名詞", reading: undefined }
  ]), "usseewa");
  // ちゃち|ゃっちゃっちゃちゃ
  assert.equal(tokensToRomaji([
    { surface_form: "ちゃち", pos: "名詞", reading: "チャチ" },
    { surface_form: "ゃっちゃっちゃちゃ", pos: "名詞", reading: undefined }
  ]), "chachatchatchacha");
  // 連れて|っ|て（保留「て」原本的接續助詞黏合）
  assert.equal(tokensToRomaji([
    { surface_form: "連れ", pos: "動詞", reading: "ツレ" },
    { surface_form: "て", pos: "助詞", pos_detail_1: "接続助詞", reading: "テ" },
    { surface_form: "っ", pos: "動詞", pos_detail_1: "非自立", reading: "ッ" },
    { surface_form: "て", pos: "助詞", pos_detail_1: "接続助詞", reading: "テ" }
  ]), "tsuretette");
});

test("tokensToRomaji: 跨詞長音「ー」延長前一詞尾母音", () => {
  assert.equal(tokensToRomaji([
    { surface_form: "や", pos: "助詞", reading: "ヤ" },
    { surface_form: "ー", pos: "名詞", reading: undefined },
    { surface_form: "だ", pos: "助動詞", reading: "ダ" },
    { surface_form: "ー", pos: "名詞", reading: undefined },
    { surface_form: "‼", pos: "名詞", reading: undefined }
  ]), "yaadaa!!");
  assert.equal(tokensToRomaji([
    { surface_form: "べ", pos: "助詞", reading: "ベ" },
    { surface_form: "ー", pos: "名詞", reading: undefined },
    { surface_form: "って", pos: "助詞", reading: "ッテ" }
  ]), "beette");
  assert.equal(tokensToRomaji([
    { surface_form: "う", pos: "感動詞", reading: "ウ" },
    { surface_form: "ぉ", pos: "名詞", reading: undefined },
    { surface_form: "ー", pos: "名詞", reading: undefined },
    { surface_form: "あい", pos: "名詞", reading: "アイ" },
    { surface_form: "に", pos: "助詞", reading: "ニ" },
    { surface_form: "ー", pos: "名詞", reading: undefined }
  ]), "woo ai nii");
  // 純 ASCII 後接長音
  assert.equal(tokensToRomaji([
    { surface_form: "No", pos: "名詞", reading: undefined },
    { surface_form: "ー", pos: "名詞", reading: undefined }
  ]), "Noo");
});

test("tokensToRomaji: 多字元全形／中日標點逐字正規化與擴充 PUNCT", () => {
  assert.equal(tokensToRomaji([
    { surface_form: "(", pos: "記号", reading: "(" },
    { surface_form: "HEY", pos: "名詞", reading: undefined },
    { surface_form: "！)", pos: "名詞", reading: undefined }
  ]), "(HEY!)");
  assert.equal(tokensToRomaji([
    { surface_form: "（", pos: "記号", reading: "（" },
    { surface_form: "fight", pos: "名詞", reading: undefined },
    { surface_form: "!）", pos: "名詞", reading: undefined }
  ]), "(fight!)");
  assert.equal(tokensToRomaji([
    { surface_form: "【", pos: "記号", reading: "【" },
    { surface_form: "神官", pos: "名詞", reading: "シンカン" },
    { surface_form: "】", pos: "記号", reading: "】" },
    { surface_form: "‥‥", pos: "名詞", reading: undefined },
    { surface_form: "･･･", pos: "名詞", reading: undefined },
    { surface_form: "︕", pos: "名詞", reading: undefined },
    { surface_form: "‼", pos: "名詞", reading: undefined }
  ]), "[shinkan].......!!!");
  assert.equal(tokensToRomaji([
    { surface_form: "いつか", pos: "副詞", reading: "イツカ" },
    { surface_form: "／", pos: "記号", reading: "／" },
    { surface_form: "＃", pos: "記号", reading: "＃" },
    { surface_form: "皆無", pos: "名詞", reading: "カイム" },
    { surface_form: "—", pos: "記号", reading: "—" },
    { surface_form: "――", pos: "名詞", reading: undefined }
  ]), "itsuka / #kaimu - --");
});

test("tokensToRomaji: 非助詞は／へ（こんにちは／こんばんは／では／それでは／へのかっぱ）與跨詞 n'", () => {
  assert.equal(tokensToRomaji([{ surface_form: "こんにちは", pos: "感動詞", reading: "コンニチハ" }]), "konnichiwa");
  assert.equal(tokensToRomaji([{ surface_form: "こんばんは", pos: "感動詞", reading: "コンバンハ" }]), "konbanwa");
  assert.equal(tokensToRomaji([{ surface_form: "では", pos: "接続詞", reading: "デハ" }]), "dewa");
  assert.equal(tokensToRomaji([{ surface_form: "それでは", pos: "接続詞", reading: "ソレデハ" }]), "soredewa");
  assert.equal(tokensToRomaji([
    { surface_form: "へ", pos: "助詞", reading: "ヘ" },
    { surface_form: "の", pos: "助詞", reading: "ノ" },
    { surface_form: "かっぱ", pos: "名詞", reading: "カッパ" }
  ]), "he no kappa");
  // 跨詞黏合 n + [aiueoy] 補撇號
  assert.equal(tokensToRomaji([
    { surface_form: "そんな", pos: "連体詞", reading: "ソンナ" },
    { surface_form: "ん", pos: "名詞", pos_detail_1: "非自立", reading: "ン" },
    { surface_form: "や", pos: "助動詞", reading: "ヤ" },
    { surface_form: "だ", pos: "助動詞", reading: "ダ" },
    { surface_form: "よ", pos: "助詞", reading: "ヨ" }
  ]), "sonna n'yada yo");
  assert.equal(tokensToRomaji([
    { surface_form: "劇団", pos: "名詞", reading: "ゲキダン" },
    { surface_form: "員", pos: "名詞", pos_detail_1: "接尾", reading: "イン" }
  ]), "gekidan'in");
});

test("kuromoji 整合回歸測試：真實歌詞句", { skip: !kuromojiTk }, () => {
  const conv = s => tokensToRomaji(tokenizeWithRuby(kuromojiTk, s));
  assert.equal(conv("はぁ？うっせぇうっせぇうっせぇわ"), "haa? usseeusseeusseewa");
  assert.equal(conv("Maxxin out 全力(ぜんりょく)で 上等(じょうとう)! 自分勝手(じぶんかって)"), "Maxxin out zenryoku de joutou! jibunkatte");
  assert.equal(conv("ちゃちゃっちゃっちゃちゃ、なななななー"), "chachatchatchacha, na na na na naa");
  assert.equal(conv("やーだー‼"), "yaadaa!!");
  assert.equal(conv("あーでもない　こーでもない"), "aa demo nai koo de mo nai");
  assert.equal(conv("べーって舌を出す"), "beette shita o dasu");
  assert.equal(conv("たいへんよくできました、もう いーかい？"), "taihen yoku dekimashita, mou ii kai?");
  assert.equal(conv("うぉーあいにー"), "woo ai nii");
  assert.equal(conv("役者(やくしゃ)は揃(そろ)った あっかんべー"), "yakusha wa sorotta akkanbee");
  assert.equal(conv("今に見てろこのluv(ラヴ)"), "ima ni mi tero kono ravu");
  assert.equal(conv("人か悪魔か（どちら）が滅ぶまで　逃れられない"), "dochira ga horobu made nogarerarenai");
  assert.equal(conv("え、ほんと？ え、ほんと？ その勘違い　最高　(HEY！)"), "e, honto? e, honto? sono kanchigai saikou (HEY!)");
  assert.equal(conv("（カバディ、カバディfight!）もぅ！"), "(kabadi, kabadi fight!) mou!");
  assert.equal(conv("跳ねるすきっぷすきっぷすきっぷ あっそ、へのかっぱ"), "haneru sukippusukippusukippu a so, he no kappa");
  assert.equal(conv("こんばんは、今平気かな？"), "konbanwa, kon heiki ka na?");
  assert.equal(conv("そんなんやだよちょっと待って"), "sonna n'yada yo chotto matte");
  assert.equal(conv("産(う)まれし誰(だれ)しも劇団(げきだん)員(いん)"), "umareshi dare shimo gekidan'in");
  assert.equal(conv("100％は分からない"), "100% wa wakaranai");
});
