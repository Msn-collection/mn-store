// קטלוג המוצרים של M&N – משותף לחנות (index.html) ולפאנל הניהול (admin.html)
const DEFAULT_PRODUCTS = [
  {
    "id": "wt-paazomu-main",
    "name": "שעון PAAZOMU מתומן מפלדת אל-חלד",
    "name_en": "PAAZOMU Octagonal Stainless Steel Watch",
    "dept": "watches",
    "cat": "watches",
    "sub": null,
    "jeanLen": null,
    "price": 229.9,
    "color": "שחור מלא",
    "color_en": "Black Black",
    "badge": "מבצע",
    "badge_en": "Sale",
    "sizes": [
      "ONE SIZE"
    ],
    "colors": [
      {
        "he": "שחור מלא",
        "en": "Black Black",
        "hex": "#202226",
        "img": "images/watermarked_img_1622696581013387_10c592.webp",
        "sideImg": "images/watermarked_img_2158880000655329_1e3be5.webp",
        "closeupImg": "images/watermarked_img_8242920062987804_ae117a.webp"
      },
      {
        "he": "רוז גולד / לוח שחור",
        "en": "Rose Gold / Black",
        "hex": "#b76e5c",
        "img": "images/watermarked_img_1760217499965754_535a49.webp",
        "sideImg": "images/watermarked_img_1412771690308436_e7ed39.webp",
        "closeupImg": "images/watermarked_img_1753192106808446_990c28.webp"
      },
      {
        "he": "רוז גולד / לוח לבן",
        "en": "Rose Gold / White",
        "hex": "#d9a08f",
        "img": "images/watermarked_img_1128789767157024_7b7be0.webp",
        "sideImg": "images/watermarked_img_9200930643309688_cb40b0.webp",
        "closeupImg": "images/watermarked_img_3467314577586399_21af1e.webp"
      },
      {
        "he": "רוז גולד / לוח כחול",
        "en": "Rose Gold / Blue",
        "hex": "#4a5e78",
        "img": "images/watermarked_img_6860870541463311_4d91bd.webp",
        "sideImg": "images/watermarked_img_8344331885811320_aff31e.webp",
        "closeupImg": "images/watermarked_img_1119408841867623_2f7014.webp"
      },
      {
        "he": "כסוף / לוח שחור",
        "en": "Silver / Black",
        "hex": "#686e75",
        "img": "images/watermarked_img_1375130270646439_41720a.webp",
        "sideImg": "images/watermarked_img_5316199440578996_6374d7.webp",
        "closeupImg": "images/watermarked_img_1470933714568748_8f4c5b.webp"
      },
      {
        "he": "כסוף / לוח לבן",
        "en": "Silver / White",
        "hex": "#e8eaed",
        "img": "images/watermarked_img_4295689852433902_a31e21.webp",
        "sideImg": "images/watermarked_img_1466248030589293_1b679c.webp",
        "closeupImg": "images/watermarked_img_1058149167244894_ae19b2.webp"
      }
    ],
    "img": "images/watermarked_img_1622696581013387_10c592.webp",
    "desc": "פלדת אל-חלד (סטיינלס סטיל) – לא משחיר. עיצוב מתומן אייקוני, עמיד למים ועם תאריכון מואר – כל 6 הצבעים בלחיצה אחת.",
    "desc_en": "Stainless steel – tarnish-free & won't turn black. Iconic octagonal bezel, waterproof with luminous date.",
    "oldPrice": 479.9
  },
  {
    "id": "wt-poedagar-square",
    "name": "שעון POEDAGAR מרובע",
    "name_en": "POEDAGAR Square Watch",
    "dept": "watches",
    "cat": "watches",
    "sub": null,
    "jeanLen": null,
    "price": 169.9,
    "color": "כסף / לוח לבן",
    "color_en": "Silver / White Dial",
    "badge": "מבצע",
    "badge_en": "Sale",
    "sizes": [
      "ONE SIZE"
    ],
    "colors": [
      {
        "he": "כסף / לוח לבן",
        "en": "Silver / White",
        "hex": "#e5e7eb",
        "img": "images/watermarked_img_1407167494230639_c89796.webp",
        "sideImg": "images/watermarked_img_7461340282085545_827528.webp",
        "closeupImg": "images/watermarked_img_4333623287285384_a230d6.webp"
      },
      {
        "he": "כסף / לוח ירוק",
        "en": "Silver / Green",
        "hex": "#165c43",
        "img": "images/watermarked_img_6574719000308749_773be2.webp",
        "sideImg": "images/watermarked_img_4989550188884744_669a17.webp",
        "closeupImg": "images/watermarked_img_5045989420728577_04ebfa.webp"
      },
      {
        "he": "כסף / לוח כחול",
        "en": "Silver / Blue",
        "hex": "#25507d",
        "img": "images/watermarked_img_6595549119750577_9a9a71.webp",
        "sideImg": "images/watermarked_img_3544160191578572_b6de01.webp",
        "closeupImg": "images/watermarked_img_2424041512095447_9eadc6.webp"
      },
      {
        "he": "כסף / לוח טורקיז-ירוק",
        "en": "Silver / Teal",
        "hex": "#18949e",
        "img": "images/watermarked_img_1221174841520474_0edf8b.webp",
        "sideImg": "images/watermarked_img_6515798403965780_b3bf34.webp",
        "closeupImg": "images/watermarked_img_3163377311165873_522ee9.webp"
      },
      {
        "he": "כסף / לוח שחור",
        "en": "Silver / Black",
        "hex": "#26282b",
        "img": "images/watermarked_img_6079936645294154_51b859.webp",
        "sideImg": "images/watermarked_img_4690830767367019_33339c.webp",
        "closeupImg": "images/watermarked_img_7709658508351329_267ac6.webp"
      },
      {
        "he": "זהב אדום / לוח לבן",
        "en": "Rose Gold / White",
        "hex": "#d9a087",
        "img": "images/watermarked_img_7553909291464303_c4d337.webp",
        "sideImg": "images/watermarked_img_2627711336567291_7f8283.webp",
        "closeupImg": "images/watermarked_img_1823106132826346_c9dc04.webp"
      },
      {
        "he": "זהב אדום / לוח שחור",
        "en": "Rose Gold / Black",
        "hex": "#b87a60",
        "img": "images/watermarked_img_1095808140568105_4a94e0.webp",
        "sideImg": "images/watermarked_img_4606338365848139_0534fb.webp",
        "closeupImg": "images/watermarked_img_2776019610236433_77b829.webp"
      }
    ],
    "img": "images/watermarked_img_1407167494230639_c89796.webp",
    "desc": "פלדת אל-חלד (סטיינלס סטיל) – לא משחיר. קייס מרובע נקי עם לוח פסים, עמיד למים ומגיע עם מתקן קיצור רצועה.",
    "desc_en": "Stainless steel – tarnish-free & won't turn black. Sleek square-rounded watch with strap adjuster.",
    "oldPrice": 599.9
  },
  {
    "id": "wt-longlux-skeleton",
    "name": "שעון שלד אוטומטי LONGLUX 40 מ״מ",
    "name_en": "LONGLUX Automatic Skeleton Watch 40mm",
    "dept": "watches",
    "cat": "watches",
    "sub": null,
    "jeanLen": null,
    "price": 229.9,
    "color": "כסף / כחול",
    "color_en": "Blue Silver",
    "badge": "מבצע",
    "badge_en": "Sale",
    "sizes": [
      "ONE SIZE"
    ],
    "colors": [
      {
        "he": "כסף / כחול",
        "en": "Blue Silver",
        "hex": "#29689a",
        "img": "images/watermarked_img_4259078226218752_2fcc73.webp",
        "sideImg": "images/watermarked_img_9286908075887544_7ba6aa.webp",
        "closeupImg": "images/watermarked_img_2134259269289865_4a4e7b.webp"
      },
      {
        "he": "זהב / לבן",
        "en": "Gold & White",
        "hex": "#d4af37",
        "img": "images/watermarked_img_5313364293893812_85ba9b.webp",
        "sideImg": "images/watermarked_img_7803212414031746_3654d4.webp",
        "closeupImg": "images/watermarked_img_1391645167313445_24d467.webp"
      },
      {
        "he": "זהב מלא",
        "en": "Gold",
        "hex": "#c89b2b",
        "img": "images/watermarked_img_1502988233506556_a0b438.webp",
        "sideImg": "images/watermarked_img_1809006899740500_590e4b.webp",
        "closeupImg": "images/watermarked_img_1538122803806450_99ff58.webp"
      },
      {
        "he": "זהב / שחור",
        "en": "Gold Black",
        "hex": "#332914",
        "img": "images/watermarked_img_8095991847465469_83fa7a.webp",
        "sideImg": "images/watermarked_img_1647337501491308_a1b570.webp",
        "closeupImg": "images/watermarked_img_5041208210306804_1c9ad8.webp"
      },
      {
        "he": "שחור מלא",
        "en": "Black",
        "hex": "#16171a",
        "img": "images/watermarked_img_3875579981166463_09b4ba.webp",
        "sideImg": "images/watermarked_img_8846967134060426_6d9fd3.webp",
        "closeupImg": "images/watermarked_img_3459900519903043_7096c5.webp"
      }
    ],
    "img": "images/watermarked_img_4259078226218752_2fcc73.webp",
    "desc": "פלדת אל-חלד (סטיינלס סטיל) – לא משחיר. מנגנון שלד פתוח ללא סוללה – לחצו על הצבע כדי לראות את השעון בזמן אמת.",
    "desc_en": "Stainless steel – tarnish-free & won't turn black. Self-winding open-heart mechanical movement in 5 colors.",
    "oldPrice": 479.9
  },
  {
    "id": "wt-longlux-iced",
    "name": "שעון שלד משובץ LONGLUX 8057ZK",
    "name_en": "LONGLUX Iced Skeleton Automatic 8057ZK",
    "dept": "watches",
    "cat": "watches",
    "sub": null,
    "jeanLen": null,
    "price": 269.9,
    "color": "זהב מלא משובץ",
    "color_en": "8057ZK Golden",
    "badge": "מבצע",
    "badge_en": "Sale",
    "sizes": [
      "ONE SIZE"
    ],
    "colors": [
      {
        "he": "זהב מלא",
        "en": "Golden",
        "hex": "#d4af37",
        "img": "images/watermarked_img_1558266620812540_6c5263.webp",
        "sideImg": "images/watermarked_img_1013731575422655_92d207.webp",
        "closeupImg": "images/watermarked_img_1237059785068330_e74395.webp"
      },
      {
        "he": "כסף–זהב / שחור",
        "en": "Gold Black Two-Tone",
        "hex": "#8c7d55",
        "img": "images/watermarked_img_1495171911574006_5de6c2.webp",
        "sideImg": "images/watermarked_img_1107252258809363_5a1318.webp",
        "closeupImg": "images/watermarked_img_1747964386318931_5a4301.webp"
      },
      {
        "he": "כסף–זהב / לבן",
        "en": "Golden White Two-Tone",
        "hex": "#c9c0a8",
        "img": "images/watermarked_img_1205064716714244_c3ff06.webp",
        "sideImg": "images/watermarked_img_9775901262856011_07682d.webp",
        "closeupImg": "images/watermarked_img_3082479334011605_f49fa4.webp"
      }
    ],
    "img": "images/watermarked_img_1558266620812540_6c5263.webp",
    "desc": "פלדת אל-חלד (סטיינלס סטיל) – לא משחיר. שילוב מנצח של מנגנון שלד פתוח ובזל משובץ אבנים נוצצות שמושך כל מבט.",
    "desc_en": "Stainless steel – tarnish-free & won't turn black. Open skeleton dial with sparkling iced-out crystal bezel.",
    "oldPrice": 479.9
  },
  {
    "id": "wt-matte-duo",
    "name": "סט 2 שעוני קוורץ מתומנים מט (שחור + לבן)",
    "name_en": "2-Piece Matte Octagonal Watch Set (Black + White)",
    "dept": "watches",
    "cat": "watches",
    "sub": null,
    "jeanLen": null,
    "price": 169.9,
    "oldPrice": 369.9,
    "color": "שחור מט + לבן מט",
    "color_en": "Matte Black + White",
    "badge": "מבצע · סט 2 יחידות",
    "badge_en": "Sale · 2-Watch Set",
    "sizes": [
      "ONE SIZE"
    ],
    "colors": [
      {
        "he": "שחור מט + לבן מט",
        "en": "Black + White Set",
        "hex": "#222428",
        "img": "images/watermarked_img_2084042535368967_ba4e8f.webp",
        "sideImg": "images/watermarked_img_1770856239343175_8b0de0.webp",
        "closeupImg": "images/watermarked_img_1524630387242857_02391f.webp"
      }
    ],
    "img": "images/watermarked_img_2084042535368967_ba4e8f.webp",
    "desc": "פלדת אל-חלד (סטיינלס סטיל) – לא משחיר. סט של שני שעונים – שחור מט ולבן מט שסוגרים כל אאוטפיט בסטייל.",
    "desc_en": "Stainless steel – tarnish-free & won't turn black. Two sleek matte octagonal quartz watches in one value pack.",
    "views": [
      {
        "key": "front",
        "he": "חזית",
        "en": "Front"
      },
      {
        "key": "side",
        "he": "צד",
        "en": "Side",
        "img": "images/watermarked_img_1770856239343175_8b0de0.webp"
      }
    ]
  },
  {
    "id": "hat-na-wings",
    "name": "כובע NA סגור מאחורה – מצחייה שטוחה",
    "name_en": "NA Closed-Back Flat-Bill Cap",
    "dept": "hats",
    "cat": "hats",
    "sub": null,
    "jeanLen": null,
    "price": 129.9,
    "recommended": true,
    "color": "שחור",
    "color_en": "Black",
    "badge": "מומלץ · סגור מאחורה",
    "badge_en": "Recommended · Closed Back",
    "sizes": [
      "ONE SIZE"
    ],
    "colors": [
      {
        "he": "שחור",
        "en": "Black",
        "hex": "#18191b",
        "img": "images/watermarked_img_1750164252216127_ecc7c3.webp",
        "backImg": "images/watermarked_img_1320360831592506_7538c7.webp",
        "sideImg": "images/watermarked_img_1062436464543520_277e20.webp",
        "closeupImg": "images/watermarked_img_6945775833806538_94f318.webp"
      },
      {
        "he": "קאמו (הסוואה)",
        "en": "Camo",
        "hex": "#545b43",
        "img": "images/watermarked_img_4449233773839532_304485.webp",
        "backImg": "images/watermarked_img_5153898854653917_9cb11a.webp",
        "sideImg": "images/watermarked_img_1245447721214788_8422af.webp",
        "closeupImg": "images/watermarked_img_1110335231203444_6ed264.webp"
      },
      {
        "he": "כחול נייבי",
        "en": "Navy Blue",
        "hex": "#1d2c4a",
        "img": "images/watermarked_img_2237497135570116_b63a17.webp",
        "backImg": "images/watermarked_img_1379577449043525_6eb13d.webp",
        "sideImg": "images/watermarked_img_1340268656978082_a7ccd6.webp",
        "closeupImg": "images/watermarked_img_5674329714652689_95fc48.webp"
      }
    ],
    "img": "images/watermarked_img_1750164252216127_ecc7c3.webp",
    "backImg": "images/watermarked_img_1320360831592506_7538c7.webp",
    "desc": "מומלץ! כובע סגור מאחורה עם רקמת NA תלת־ממדית והילה צהובה, ורקמת כנפיים מאחורה – תצוגת מקדימה/מאחורה בכל 3 הצבעים שבמלאי.",
    "desc_en": "Recommended! Solid closed-back cap with 3D NA embroidery and rear wing embroidery across all 3 in-stock colors."
  },
  {
    "id": "hat-reaper-crew",
    "name": "כובע REAPER CREW רקום",
    "name_en": "REAPER CREW Embroidered Cap",
    "dept": "hats",
    "cat": "hats",
    "sub": null,
    "jeanLen": null,
    "price": 129.9,
    "color": "שחור",
    "color_en": "Black",
    "badge": "סגור מאחורה",
    "badge_en": "Closed Back",
    "sizes": [
      "ONE SIZE"
    ],
    "colors": [
      {
        "he": "שחור",
        "en": "Black",
        "hex": "#141416",
        "img": "images/watermarked_img_2966714765467536_7bc010.webp",
        "sideImg": "images/watermarked_img_1138055687856143_311aa3.webp",
        "closeupImg": "images/watermarked_img_1627102630688878_1736a1.webp"
      }
    ],
    "img": "images/watermarked_img_2966714765467536_7bc010.webp",
    "desc": "כובע דארק קלאסי, סגור מאחורה, עם רקמה חדה שמתאימה לכל לוק.",
    "desc_en": "Dark closed-back cap essential with crisp contrast embroidery.",
    "views": [
      {
        "key": "front",
        "he": "מאחורה",
        "en": "Back"
      },
      {
        "key": "side",
        "he": "צד",
        "en": "Side",
        "img": "images/watermarked_img_1138055687856143_311aa3.webp"
      }
    ]
  },
  {
    "id": "hat-plain-closed",
    "name": "כובע בייסבול חלק סגור מאחורה (57-58CM)",
    "name_en": "Minimalist Closed-Back Fitted Cap (57-58cm)",
    "dept": "hats",
    "cat": "hats",
    "sub": null,
    "jeanLen": null,
    "price": 99.9,
    "oldPrice": 119.9,
    "color": "שחור חלק",
    "color_en": "Matte Black",
    "badge": "מבצע · סגור מאחורה",
    "badge_en": "Sale · Closed Back",
    "sizes": [
      "57-58CM"
    ],
    "colors": [
      {
        "he": "שחור חלק",
        "en": "Black",
        "hex": "#1c1d20",
        "img": "images/watermarked_img_9172583316608334_5fd50d.webp",
        "sideImg": "images/watermarked_img_1475111973010104_6b3bc5.webp",
        "backImg": "images/watermarked_img_1199231874032103_0e8551.webp",
        "closeupImg": "images/watermarked_img_1588035605365562_92749b.webp"
      }
    ],
    "img": "images/watermarked_img_9172583316608334_5fd50d.webp",
    "backImg": "images/watermarked_img_1199231874032103_0e8551.webp",
    "desc": "במבצע ₪99.90 במקום ₪119! כובע סגור מאחורה בלי לוגו מיותר, גזרה נקייה שיושבת בול על הראש (מידה 57-58 ס״מ).",
    "desc_en": "On sale: ₪99.90 instead of ₪119! Clean unbranded closed-back fitted cap (size 57-58cm).",
    "views": [
      {
        "key": "front",
        "he": "מקדימה",
        "en": "Front"
      },
      {
        "key": "side",
        "he": "צד",
        "en": "Side",
        "img": "images/watermarked_img_1475111973010104_6b3bc5.webp"
      },
      {
        "key": "back",
        "he": "מאחורה",
        "en": "Back",
        "img": "images/watermarked_img_1199231874032103_0e8551.webp"
      }
    ]
  },
  {
    "id": "hat-asher-distressed",
    "name": "כובע קרוע Asher / LoL עם סיכות ביטחון",
    "name_en": "Asher / LoL Distressed Safety-Pin Cap",
    "dept": "hats",
    "cat": "hats",
    "sub": null,
    "jeanLen": null,
    "price": 119.9,
    "oldPrice": 169.9,
    "color": "לבן",
    "color_en": "White",
    "badge": "מבצע",
    "badge_en": "Sale",
    "sizes": [
      "ONE SIZE"
    ],
    "colors": [
      {
        "he": "לבן",
        "en": "White",
        "hex": "#f2f1ed",
        "img": "images/watermarked_img_8697638063639580_2b4a02.webp",
        "sideImg": "images/watermarked_img_1578509168243235_27627f.webp",
        "closeupImg": "images/watermarked_img_1386811277993075_348515.webp",
        "backImg": "images/watermarked_img_8053081604270203_ed51b6.webp"
      },
      {
        "he": "ירוק מרווה",
        "en": "Sage Green",
        "hex": "#74a58f",
        "img": "images/watermarked_img_1234681148422422_117894.webp",
        "sideImg": "images/watermarked_img_8702632901275863_7d3045.webp",
        "closeupImg": "images/watermarked_img_1563436622739517_30adeb.webp",
        "backImg": "images/watermarked_img_9937345960104747_2afda9.webp"
      },
      {
        "he": "בז׳ / חאקי",
        "en": "Beige / Khaki",
        "hex": "#d9ceb8",
        "img": "images/watermarked_img_1275407133097362_4b0789.webp",
        "sideImg": "images/watermarked_img_1221012596264378_86375c.webp",
        "closeupImg": "images/watermarked_img_6049548449956645_7b3b1d.webp",
        "backImg": "images/watermarked_img_5167591667926352_3c6bf4.webp"
      }
    ],
    "img": "images/watermarked_img_8697638063639580_2b4a02.webp",
    "desc": "במבצע ₪119.90 במקום ₪169! לוק משופשף ומדליק עם קרעים, רקמת Asher/LoL וסיכות ביטחון אמיתיות בצד.",
    "desc_en": "On sale: ₪119.90 instead of ₪169! Washed distressed cap with embroidered graphics and metal safety pin detail."
  },
  {
    "id": "hat-star-trucker",
    "name": "כובע רשת טראקר כוכבים וספינה",
    "name_en": "5-Star Ship Mesh Trucker Cap",
    "dept": "hats",
    "cat": "hats",
    "sub": null,
    "jeanLen": null,
    "price": 119.9,
    "oldPrice": 169.9,
    "color": "שחור",
    "color_en": "Black",
    "badge": "מבצע",
    "badge_en": "Sale",
    "sizes": [
      "ONE SIZE"
    ],
    "colors": [
      {
        "he": "שחור",
        "en": "Black",
        "hex": "#16171a",
        "img": "images/watermarked_img_4261139549612276_b0d362.webp",
        "backImg": "images/watermarked_img_1447580392993922_ca88f6.webp",
        "sideImg": "images/watermarked_img_4097520954148067_f3a151.webp",
        "closeupImg": "images/watermarked_img_3769169620636272_3ef398.webp"
      },
      {
        "he": "אפור",
        "en": "Grey",
        "hex": "#b7b8b3",
        "img": "images/watermarked_img_1158998413043112_fe13ce.webp",
        "backImg": "images/watermarked_img_8698349344441113_da9a9e.webp",
        "sideImg": "images/watermarked_img_5459565582033104_be8716.webp",
        "closeupImg": "images/watermarked_img_1037482409121041_e3d05b.webp"
      }
    ],
    "img": "images/watermarked_img_4261139549612276_b0d362.webp",
    "desc": "במבצע ₪119.90 במקום ₪169! כובע רשת נושם עם רקמת 5 כוכבים ואונייה מקדימה וכוכבים בצד – אחד הדגמים הנמכרים ברשת.",
    "desc_en": "On sale: ₪119.90 instead of ₪169! Breathable mesh trucker cap with embroidered 5-star ship logo."
  },
  {
    "id": "jw-flame-necklace",
    "name": "שרשרת להבה משובצת זירקונים",
    "name_en": "Iced Zircon Flame Necklace",
    "dept": "jewelry",
    "cat": "jewelry",
    "sub": "necklace",
    "jeanLen": null,
    "price": 129.9,
    "color": "זהב ורוד",
    "color_en": "Rose Gold",
    "badge": "דרופ חדש",
    "badge_en": "New Drop",
    "recommended": true,
    "sizes": [
      "ONE SIZE"
    ],
    "inStock": true,
    "desc": "שרשרת כדורים אלגנטית עם תליון להבה משובץ זירקונים מנצנצים בגימור מבריק.",
    "desc_en": "Beaded chain necklace with a sparkling zircon-paved Flame pendant.",
    "img": "images/mn_hamsa_main_b44185.webp",
    "colors": [
      {
        "he": "זהב ורוד",
        "en": "Rose Gold",
        "hex": "#d9a093",
        "img": "images/mn_hamsa_main_b44185.webp",
        "sideImg": "images/mn_hamsa_side_d58e05.webp",
        "closeupImg": "images/mn_hamsa_close_de5856.webp"
      },
      {
        "he": "זהב",
        "en": "Gold",
        "hex": "#d4af37",
        "img": "images/mn_flame_gold_acd32f.webp",
        "sideImg": "images/mn_flame_gold_side_2b0bcc.webp",
        "closeupImg": "images/mn_flame_gold_close_c7387e.webp"
      },
      {
        "he": "כסף",
        "en": "Silver",
        "hex": "#cfcfd4",
        "img": "images/mn_flame_silver_bf38c6.webp",
        "sideImg": "images/mn_flame_sil_side_bd498c.webp",
        "closeupImg": "images/mn_flame_sil_close_8ab946.webp"
      }
    ]
  },
  {
    "id": "jw-hamsa-necklace",
    "name": "שרשרת חמסה משובצת זירקונים",
    "name_en": "Iced Zircon Hamsa Necklace",
    "dept": "jewelry",
    "cat": "jewelry",
    "sub": "necklace",
    "jeanLen": null,
    "price": 129.9,
    "color": "כסף",
    "color_en": "Silver",
    "badge": "מומלץ",
    "badge_en": "Recommended",
    "recommended": true,
    "sizes": [
      "ONE SIZE"
    ],
    "inStock": true,
    "desc": "שרשרת כדורים אלגנטית עם תליון חמסה משובץ זירקונים ועין מרכזית מנצנצת.",
    "desc_en": "Beaded chain necklace with a sparkling zircon-paved Hamsa palm pendant.",
    "img": "images/mn_hamsa_card_main_a0224f.webp",
    "colors": [
      {
        "he": "כסף",
        "en": "Silver",
        "hex": "#cfcfd4",
        "img": "images/mn_hamsa_card_main_a0224f.webp",
        "sideImg": "images/mn_hamsa_sil_side_f47f4d.webp",
        "closeupImg": "images/mn_hamsa_sil_close_a62d1d.webp"
      },
      {
        "he": "זהב",
        "en": "Gold",
        "hex": "#d4af37",
        "img": "images/mn_hamsa_gold_33534d.webp",
        "sideImg": "images/mn_hamsa_gold_side_9ee765.webp",
        "closeupImg": "images/mn_hamsa_gold_close_35214d.webp"
      },
      {
        "he": "זהב ורוד",
        "en": "Rose Gold",
        "hex": "#d9a093",
        "img": "images/mn_hamsa_rose_98e9ec.webp",
        "sideImg": "images/mn_hamsa_rose_side_95bd2d.webp",
        "closeupImg": "images/mn_hamsa_rose_close_75e862.webp"
      }
    ]
  },
  {
    "id": "jw-chai-necklace",
    "name": "שרשרת ״חי״ משובצת זירקונים",
    "name_en": "Iced Zircon Chai Pendant Necklace",
    "dept": "jewelry",
    "cat": "jewelry",
    "sub": "necklace",
    "jeanLen": null,
    "price": 129.9,
    "color": "זהב",
    "color_en": "Gold",
    "badge": "מומלץ",
    "badge_en": "Recommended",
    "recommended": true,
    "sizes": [
      "ONE SIZE"
    ],
    "inStock": true,
    "desc": "שרשרת כדורים עם תליון ״חי״ משובץ זירקונים מנצנצים בגימור מבריק ויוקרתי.",
    "desc_en": "Beaded chain with a micro-paved zircon Hebrew Chai pendant.",
    "img": "images/mn_chai_main_b4dc77.webp",
    "colors": [
      {
        "he": "זהב",
        "en": "Gold",
        "hex": "#d4af37",
        "img": "images/mn_chai_main_b4dc77.webp",
        "sideImg": "images/mn_chai_side_f2164b.webp",
        "closeupImg": "images/mn_chai_close_177a29.webp"
      },
      {
        "he": "כסף",
        "en": "Silver",
        "hex": "#cfcfd4",
        "img": "images/mn_chai_silver_78fbce.webp",
        "sideImg": "images/mn_chai_sil_side_7d1f59.webp",
        "closeupImg": "images/mn_chai_sil_close_961f49.webp"
      },
      {
        "he": "זהב ורוד",
        "en": "Rose Gold",
        "hex": "#d9a093",
        "img": "images/mn_chai_rose_87a785.webp",
        "sideImg": "images/mn_chai_rose_side_80da67.webp",
        "closeupImg": "images/mn_chai_rose_close_36962a.webp"
      }
    ]
  },
  {
    "id": "wt-tomi-giftbox",
    "name": "שעון עסקים TOMI מפלדת אל-חלד",
    "name_en": "TOMI Stainless Steel Dress Watch",
    "dept": "watches",
    "cat": "watches",
    "sub": null,
    "jeanLen": null,
    "price": 349.9,
    "color": "שחור מלא",
    "color_en": "All Black",
    "badge": "מבצע",
    "badge_en": "Sale",
    "recommended": true,
    "sizes": [
      "ONE SIZE"
    ],
    "inStock": true,
    "desc": "פלדת אל-חלד (סטיינלס סטיל) – לא משחיר. שעון עסקים קלאסי עם בזל מחורץ ותאריכון.",
    "desc_en": "Stainless steel — won't tarnish. Classic fluted-bezel business watch with date window.",
    "img": "images/mn_tomi_black_2a84d4.webp",
    "colors": [
      {
        "he": "שחור מלא",
        "en": "All Black",
        "hex": "#1a1a1d",
        "img": "images/mn_tomi_black_2a84d4.webp",
        "sideImg": "images/mn_tomi_blk_side_2a4bbd.webp",
        "closeupImg": "images/mn_tomi_blk_close_b65a8b.webp"
      },
      {
        "he": "כסף / זהב",
        "en": "Silver / Gold",
        "hex": "#cbb376",
        "img": "images/mn_tomi_main_1eee29.webp",
        "sideImg": "images/mn_tomi_side_bfa1ad.webp",
        "closeupImg": "images/mn_tomi_close_a51111.webp"
      },
      {
        "he": "כסף / כחול",
        "en": "Silver / Blue",
        "hex": "#2a4d7d",
        "img": "images/mn_tomi_blue_926991.webp",
        "sideImg": "images/mn_tomi_blue_side_c53255.webp",
        "closeupImg": "images/mn_tomi_blue_close_f88bad.webp"
      },
      {
        "he": "שחור / זהב ורוד",
        "en": "Black / Rose Gold",
        "hex": "#b77c6e",
        "img": "images/mn_tomi_blackrose_7b337c.webp",
        "sideImg": "images/mn_tomi_blkrose_side_1f192c.webp",
        "closeupImg": "images/mn_tomi_blkrose_close_1aec9d.webp"
      },
      {
        "he": "זהב מלא",
        "en": "All Gold",
        "hex": "#d4af37",
        "img": "images/mn_tomi_gold_51871c.webp",
        "sideImg": "images/mn_tomi_gold_side_c247cf.webp",
        "closeupImg": "images/mn_tomi_gold_close_dbcb29.webp"
      }
    ],
    "oldPrice": 699.9
  },
  {
    "id": "wt-sport-skeleton",
    "name": "שעון שלד ספורטיבי (רצועת סיליקון)",
    "name_en": "Tonneau Sport Skeleton Watch",
    "dept": "watches",
    "cat": "watches",
    "sub": null,
    "jeanLen": null,
    "price": 189.9,
    "color": "שחור מלא",
    "color_en": "All Black",
    "badge": "מבצע",
    "badge_en": "Sale",
    "sizes": [
      "ONE SIZE"
    ],
    "inStock": true,
    "desc": "פלדת אל-חלד (סטיינלס סטיל) – לא משחיר. עיצוב טונו ספורטיבי בולט עם לוח שלד חשוף ורצועת סיליקון נוחה.",
    "desc_en": "Stainless steel — won't tarnish. Bold tonneau skeleton design with comfortable silicone strap.",
    "img": "images/mn_skel_main_5ef190.webp",
    "colors": [
      {
        "he": "שחור מלא",
        "en": "All Black",
        "hex": "#18181b",
        "img": "images/mn_skel_main_5ef190.webp",
        "sideImg": "images/mn_skel_side_c85fcb.webp",
        "closeupImg": "images/mn_skel_close_ac0a06.webp"
      },
      {
        "he": "זהב ורוד / שחור",
        "en": "Rose Gold / Black",
        "hex": "#c98f7f",
        "img": "images/mn_skel_rose_8ec969.webp",
        "sideImg": "images/mn_skel_rose_side_b50467.webp",
        "closeupImg": "images/mn_skel_rose_close_1e5d13.webp"
      }
    ],
    "oldPrice": 479.9
  },
  {
    "id": "wt-poedagar-893-chrono",
    "name": "שעון כרונוגרף POEDAGAR 893 (רצועת סיליקון)",
    "name_en": "POEDAGAR 893 Octagonal Chronograph Watch",
    "dept": "watches",
    "cat": "watches",
    "sub": null,
    "jeanLen": null,
    "price": 199.9,
    "color": "כסף / כחול",
    "color_en": "Silver / Blue",
    "badge": "מבצע",
    "badge_en": "Sale",
    "recommended": true,
    "sizes": [
      "ONE SIZE"
    ],
    "inStock": true,
    "desc": "פלדת אל-חלד (סטיינלס סטיל) – לא משחיר. כרונוגרף מתומן עמיד למים עם לוח מובלט ותאריכון, בשילוב רצועת סיליקון איכותית.",
    "desc_en": "Stainless steel — won't tarnish. Water-resistant octagonal chronograph with textured dial, date window, and silicone strap.",
    "img": "images/mn_p893_main_de32c7.webp",
    "colors": [
      {
        "he": "כסף / כחול",
        "en": "Silver / Blue",
        "hex": "#284c7a",
        "img": "images/mn_p893_main_de32c7.webp",
        "sideImg": "images/mn_p893_side_58e8a1.webp",
        "closeupImg": "images/mn_p893_close_0033e4.webp"
      },
      {
        "he": "שחור / זהב",
        "en": "Black / Gold",
        "hex": "#1a1a1c",
        "img": "images/mn_p893_black_792f6a.webp",
        "sideImg": "images/mn_p893_blkgold_side_6a264d.webp",
        "closeupImg": "images/mn_p893_blk_close_ee07ea.webp"
      },
      {
        "he": "זהב / ירוק",
        "en": "Gold / Green",
        "hex": "#285a43",
        "img": "images/mn_p893_goldgreen_37c5fd.webp",
        "sideImg": "images/mn_p893_gldgrn_side_a858be.webp",
        "closeupImg": "images/mn_p893_gldgrn_close_07e0e7.webp"
      },
      {
        "he": "כסף / לבן",
        "en": "Silver / White",
        "hex": "#d9d9de",
        "img": "images/mn_p893_white_5b0af2.webp",
        "sideImg": "images/mn_p893_white_side_f57d82.webp",
        "closeupImg": "images/mn_p893_white_close_bc1408.webp"
      }
    ],
    "oldPrice": 599.9
  },
  {
    "id": "wt-poedagar-leather",
    "name": "שעון POEDAGAR קלאסי (רצועת עור)",
    "name_en": "POEDAGAR Classic Leather Strap Watch",
    "dept": "watches",
    "cat": "watches",
    "sub": null,
    "jeanLen": null,
    "price": 179.9,
    "color": "כסף / כחול",
    "color_en": "Silver / Blue",
    "badge": "מבצע",
    "badge_en": "Sale",
    "sizes": [
      "ONE SIZE"
    ],
    "inStock": true,
    "desc": "פלדת אל-חלד (סטיינלס סטיל) – לא משחיר. גוף מרובע-מעוגל אלגנטי עם לוח פסים אופקי ורצועת עור תפורה.",
    "desc_en": "Stainless steel — won't tarnish. Sleek cushion case with horizontal-textured dial and stitched leather strap.",
    "img": "images/mn_pleather_main_4a1d4e.webp",
    "colors": [
      {
        "he": "כסף / כחול",
        "en": "Silver / Blue",
        "hex": "#21406a",
        "img": "images/mn_pleather_main_4a1d4e.webp",
        "sideImg": "images/mn_pleather_side_a6374b.webp",
        "closeupImg": "images/mn_pleather_close_44a52e.webp"
      },
      {
        "he": "כסף / ירוק",
        "en": "Silver / Green",
        "hex": "#1e5b41",
        "img": "images/mn_pleather_green_7b4ce9.webp",
        "sideImg": "images/mn_pleath_grn_side_992b9e.webp",
        "closeupImg": "images/mn_pleath_grn_close_f922f1.webp"
      },
      {
        "he": "זהב ורוד / שחור",
        "en": "Rose Gold / Black",
        "hex": "#b77c6e",
        "img": "images/mn_pleather_roseblk_a2904c.webp",
        "sideImg": "images/mn_pleath_rb_side_cb527f.webp",
        "closeupImg": "images/mn_pleath_rb_close_69dbce.webp"
      }
    ],
    "oldPrice": 599.9
  },
  {
    "id": "hat-flame-kippah",
    "cat": "hats",
    "name": "כיפה להבה בסטייל",
    "name_en": "Flame Embroidered Velvet Kippah",
    "price": 49.9,
    "badge": "חדש · רקמת להבה",
    "badge_en": "New · Flame Stitch",
    "desc": "כיפת קטיפה רכה ואיכותית בקוטר 18 ס״מ עם 4 פאנלים תפורים ורקמת להבה כסופה בולטת. מגיעה ב-6 צבעים במלאי.",
    "desc_en": "Soft 18cm velvet 4-panel kippah featuring crisp metallic silver flame embroidery. Available in 6 in-stock colors.",
    "sizes": [
      "18 ס״מ (ONE SIZE)"
    ],
    "img": "images/watermarked_img_1350264368144194_a25afd.webp",
    "colors": [
      {
        "he": "שחור",
        "en": "Black",
        "hex": "#16171a",
        "img": "images/watermarked_img_1350264368144194_a25afd.webp",
        "sideImg": "images/watermarked_img_7166391285112618_7ed589.webp",
        "closeupImg": "images/watermarked_img_1680738919385208_e72b20.webp"
      },
      {
        "he": "לבן",
        "en": "White",
        "hex": "#f2f2f2",
        "img": "images/watermarked_img_5977574977276139_1b1210.webp",
        "sideImg": "images/watermarked_img_1661354027302471_ebdac2.webp",
        "closeupImg": "images/watermarked_img_5410224408810124_858476.webp"
      },
      {
        "he": "אפור",
        "en": "Grey",
        "hex": "#6c7075",
        "img": "images/watermarked_img_2621712998577759_864148.webp",
        "sideImg": "images/watermarked_img_6603667602563957_cca6c9.webp",
        "closeupImg": "images/watermarked_img_1409559263988999_e34a04.webp"
      },
      {
        "he": "תכלת / כחול מעושן",
        "en": "Light Blue",
        "hex": "#5f7a90",
        "img": "images/watermarked_img_3065048502797099_c223a0.webp",
        "sideImg": "images/watermarked_img_1515001902164434_5f3bbe.webp",
        "closeupImg": "images/watermarked_img_1130755909801188_da5a3e.webp"
      },
      {
        "he": "סגול",
        "en": "Purple",
        "hex": "#6b4785",
        "img": "images/watermarked_img_7033658571686336_bcdd40.webp",
        "sideImg": "images/watermarked_img_1157269168379828_c354b2.webp",
        "closeupImg": "images/watermarked_img_1190966143423567_2bba0d.webp"
      },
      {
        "he": "צהוב / זהב",
        "en": "Yellow / Gold",
        "hex": "#c9a43d",
        "img": "images/watermarked_img_7817906195894516_bd8504.webp",
        "sideImg": "images/watermarked_img_3755337374388594_9706ea.webp",
        "closeupImg": "images/watermarked_img_1483491271399061_e2b6a3.webp"
      }
    ],
    "dept": "hats"
  },
  {
    "id": "jw-cuban-chain",
    "name": "שרשרת קובנית מיאמי משובצת 14 מ״מ",
    "name_en": "14mm Iced Miami Cuban Link Chain",
    "dept": "jewelry",
    "cat": "jewelry",
    "sub": null,
    "jeanLen": null,
    "price": 119.9,
    "color": "זהב",
    "color_en": "Gold",
    "badge": "מומלץ",
    "badge_en": "Recommended",
    "sizes": [
      "ONE SIZE"
    ],
    "colors": [
      {
        "he": "זהב",
        "en": "Gold",
        "hex": "#d4af37",
        "img": "images/watermarked_img_1474410314377308_040280.webp",
        "closeupImg": "images/watermarked_img_1558066548048634_505d72.webp"
      },
      {
        "he": "כסף (קלאסי)",
        "en": "Silver 1",
        "hex": "#cfd4da",
        "img": "images/watermarked_img_6144951422016787_89a36b.webp",
        "closeupImg": "images/watermarked_img_1368916953880168_7ab12e.webp"
      },
      {
        "he": "כסף (סוגר מרובע)",
        "en": "Silver Box Clasp",
        "hex": "#9aa3ad",
        "img": "images/watermarked_img_1320903253854892_8e280f.webp",
        "closeupImg": "images/watermarked_img_1381352374954903_73353b.webp"
      }
    ],
    "img": "images/watermarked_img_1474410314377308_040280.webp",
    "desc": "עובי 14 מ״מ מרשים עם שיבוץ כפול שמחזיר אור מכל זווית. אפשר לרכוש גם בסט עם הצמיד הקובני ב-₪199.90 בלבד (במקום ₪220)!",
    "desc_en": "Heavy 14mm double-row iced Cuban link chain. Also available as a matching set with the Cuban bracelet for ₪199.90 (instead of ₪220)."
  },
  {
    "id": "jw-cuban-bracelet",
    "name": "צמיד קובני מיאמי משובץ",
    "name_en": "Iced Miami Cuban Link Bracelet",
    "dept": "jewelry",
    "cat": "jewelry",
    "sub": null,
    "jeanLen": null,
    "price": 99.9,
    "color": "כסף",
    "color_en": "Silver",
    "badge": "מומלץ",
    "badge_en": "Recommended",
    "sizes": [
      "ONE SIZE"
    ],
    "colors": [
      {
        "he": "כסף",
        "en": "Silver",
        "hex": "#cfd4da",
        "img": "images/watermarked_img_9328894596258548_b2d148.webp",
        "closeupImg": "images/watermarked_img_9200927116131159_ed1e29.webp"
      },
      {
        "he": "זהב",
        "en": "Gold",
        "hex": "#d4af37",
        "img": "images/watermarked_img_1699803769583675_bb3ccb.webp",
        "closeupImg": "images/watermarked_img_6759343341400416_eee9ad.webp"
      }
    ],
    "img": "images/watermarked_img_9328894596258548_b2d148.webp",
    "desc": "התאמה מושלמת לשרשרת הקובנית או לשעון – סוגר קופסה חזק וגימור אייסט־אאוט. אפשר לרכוש בסט עם השרשרת הקובנית ב-₪199.90 (במקום ₪220)!",
    "desc_en": "Bold iced Cuban wrist bracelet. Also available as a matching set with the Cuban chain for ₪199.90 (instead of ₪220)."
  },
  {
    "id": "jw-cuban-set",
    "name": "סט קובני מיאמי (שרשרת + צמיד)",
    "name_en": "Miami Cuban Set (Chain + Bracelet)",
    "dept": "jewelry",
    "cat": "jewelry",
    "sub": null,
    "jeanLen": null,
    "price": 199.9,
    "oldPrice": 220.9,
    "color": "זהב / כסף",
    "color_en": "Gold / Silver",
    "badge": "סט משתלם",
    "badge_en": "Value Set",
    "sizes": [
      "ONE SIZE"
    ],
    "colors": [
      {
        "he": "זהב (שרשרת + צמיד)",
        "en": "Gold Set",
        "hex": "#d4af37",
        "img": "images/watermarked_img_2776627185166413_fd5411.webp"
      },
      {
        "he": "כסף (שרשרת + צמיד)",
        "en": "Silver Set",
        "hex": "#cfd4da",
        "img": "images/watermarked_img_1762179614781009_4a4cf3.webp"
      }
    ],
    "img": "images/watermarked_img_2776627185166413_fd5411.webp",
    "desc": "הסט המלא במחיר מוזל: שרשרת קובנית 14 מ״מ + צמיד קובני משובץ ב-₪199.90 במקום ₪220.",
    "desc_en": "Complete iced set: 14mm Cuban chain + matching Cuban bracelet for ₪199.90 instead of ₪220."
  },
  {
    "id": "jw-tennis-necklace",
    "name": "שרשרת טניס משובצת 20 אינץ׳",
    "name_en": "20\" Iced Tennis Necklace",
    "dept": "jewelry",
    "cat": "jewelry",
    "sub": null,
    "jeanLen": null,
    "price": 169.9,
    "color": "זהב",
    "color_en": "Gold",
    "badge": "מומלץ",
    "badge_en": "Recommended",
    "sizes": [
      "50CM / 20\""
    ],
    "colors": [
      {
        "he": "זהב",
        "en": "Gold",
        "hex": "#d4af37",
        "img": "images/watermarked_img_1537087986474941_72fd9c.webp",
        "closeupImg": "images/watermarked_img_1799138120068764_131b1e.webp"
      },
      {
        "he": "כסף",
        "en": "Silver",
        "hex": "#d6dbe0",
        "img": "images/watermarked_img_1930028114916238_56c183.webp",
        "closeupImg": "images/watermarked_img_4672068802927661_01b14d.webp"
      }
    ],
    "img": "images/watermarked_img_1537087986474941_72fd9c.webp",
    "desc": "ברק עדין ויוקרתי שמשדרג כל טי־שירט או יציאה בערב. קחו את הסט יחד עם צמיד הטניס ב-₪249.90 במקום ₪290!",
    "desc_en": "Classic 20-inch iced tennis necklace. Pair with the tennis bracelet in our bundle set for ₪249.90 (instead of ₪290)."
  },
  {
    "id": "jw-tennis-bracelet",
    "name": "צמיד טניס 4 מ״מ משובץ זירקון",
    "name_en": "4mm Zirconia Tennis Bracelet",
    "dept": "jewelry",
    "cat": "jewelry",
    "sub": null,
    "jeanLen": null,
    "price": 119.9,
    "color": "כסף / לבן",
    "color_en": "Silver / White",
    "badge": "8 צבעים",
    "badge_en": "8 Colors",
    "sizes": [
      "ONE SIZE"
    ],
    "colors": [
      {
        "he": "כסף / לבן",
        "en": "White / Silver",
        "hex": "#e5e7eb",
        "img": "images/watermarked_img_1652972531567798_100b81.webp"
      },
      {
        "he": "זהב",
        "en": "Gold",
        "hex": "#d4af37",
        "img": "images/watermarked_img_4679496802474366_70baf5.webp"
      },
      {
        "he": "שחור",
        "en": "Black",
        "hex": "#18191c",
        "img": "images/watermarked_img_3866138932542567_f135be.webp"
      },
      {
        "he": "אדום",
        "en": "Red",
        "hex": "#b01e2b",
        "img": "images/watermarked_img_8913868833491154_922e8a.webp"
      },
      {
        "he": "תכלת",
        "en": "Light Blue",
        "hex": "#2fb6d6",
        "img": "images/watermarked_img_1769969908359168_f92a1d.webp"
      },
      {
        "he": "ירוק",
        "en": "Green",
        "hex": "#137a52",
        "img": "images/watermarked_img_1729178285883750_d326eb.webp"
      },
      {
        "he": "כחול כהה",
        "en": "Deep Blue",
        "hex": "#1d3d85",
        "img": "images/watermarked_img_9467926826147276_d50f7b.webp"
      },
      {
        "he": "ורוד",
        "en": "Pink",
        "hex": "#d793b2",
        "img": "images/watermarked_img_1405091415281517_a56e51.webp"
      }
    ],
    "img": "images/watermarked_img_1652972531567798_100b81.webp",
    "desc": "צמיד טניס 4 מ״מ מנצנץ בכל 8 הצבעים. קחו את הסט יחד עם שרשרת הטניס ב-₪249.90 במקום ₪290!",
    "desc_en": "4mm zirconia tennis bracelet in all 8 in-stock colors. Bundle with the tennis necklace for ₪249.90 (instead of ₪290)."
  },
  {
    "id": "jw-tennis-set",
    "name": "סט טניס (שרשרת + צמיד)",
    "name_en": "Tennis Set (Necklace + Bracelet)",
    "dept": "jewelry",
    "cat": "jewelry",
    "sub": null,
    "jeanLen": null,
    "price": 249.9,
    "oldPrice": 290.9,
    "color": "זהב / כסף",
    "color_en": "Gold / Silver",
    "badge": "סט משתלם",
    "badge_en": "Value Set",
    "sizes": [
      "50CM + ONE SIZE"
    ],
    "colors": [
      {
        "he": "זהב (שרשרת + צמיד)",
        "en": "Gold Set",
        "hex": "#d4af37",
        "img": "images/watermarked_img_1368250087594517_e589ab.webp"
      },
      {
        "he": "כסף (שרשרת + צמיד)",
        "en": "Silver Set",
        "hex": "#d6dbe0",
        "img": "images/watermarked_img_1409390380776236_5f0d59.webp"
      }
    ],
    "img": "images/watermarked_img_1368250087594517_e589ab.webp",
    "desc": "שרשרת טניס 20 אינץ׳ + צמיד טניס 4 מ״מ ביחד ב-₪249.90 בלבד במקום ₪290.",
    "desc_en": "20-inch iced tennis necklace + 4mm tennis bracelet bundle for ₪249.90 instead of ₪290."
  },
  {
    "id": "jw-round-chain",
    "name": "שרשרת עגולה מפלדת אל-חלד",
    "name_en": "Round Stainless Steel Chain (2/3mm)",
    "dept": "jewelry",
    "cat": "jewelry",
    "sub": null,
    "jeanLen": null,
    "price": 69.9,
    "color": "כסף 2 מ״מ",
    "color_en": "2mm Silver",
    "badge": "עמיד למים",
    "badge_en": "Stainless Steel",
    "sizes": [
      "51CM (2mm)",
      "56CM (2mm)",
      "70CM (3mm)"
    ],
    "colors": [
      {
        "he": "כסף (2 מ״מ / 3 מ״מ)",
        "en": "Silver",
        "hex": "#cfd4da",
        "img": "images/watermarked_img_9244063594281109_bde65b.webp"
      },
      {
        "he": "זהב (2 מ״מ / 3 מ״מ)",
        "en": "Gold",
        "hex": "#d4af37",
        "img": "images/watermarked_img_9936129248918257_7a7fc5.webp"
      }
    ],
    "img": "images/watermarked_img_9244063594281109_bde65b.webp",
    "desc": "מינימליסטית, מפלדת אל-חלד – לא משחירה ועמידה ליומיום. בחרו צבע ועובי שמתאים לכם.",
    "desc_en": "Wear-resistant minimalist round stainless steel chain – won't tarnish."
  },
  {
    "id": "jw-snake-bracelet",
    "name": "צמיד נחש אלגנטי (17 ס״מ)",
    "name_en": "Sleek Flat Snake Bracelet (17cm)",
    "dept": "jewelry",
    "cat": "jewelry",
    "sub": null,
    "jeanLen": null,
    "price": 59.9,
    "color": "כסוף",
    "color_en": "Silver-Tone",
    "badge": "מינימליסטי",
    "badge_en": "Minimalist",
    "sizes": [
      "17CM"
    ],
    "colors": [
      {
        "he": "כסוף",
        "en": "Silver-Tone",
        "hex": "#d5dae0",
        "img": "images/watermarked_img_1065407133080587_ca79f7.webp",
        "closeupImg": "images/watermarked_img_1083202804005306_de0b36.webp"
      }
    ],
    "img": "images/watermarked_img_1065407133080587_ca79f7.webp",
    "desc": "צמיד נחש דק ואלגנטי בגימור מבריק בגוון כסוף – משתלב מושלם לבד או ליד השעון.",
    "desc_en": "Sleek polished silver-tone flat snake bracelet (17cm)."
  },
  {
    "id": "jw-clover-tennis-bracelet",
    "name": "צמיד טניס תלתן משובץ TOPGRILLZ",
    "name_en": "TOPGRILLZ Iced Clover Tennis Bracelet",
    "dept": "jewelry",
    "cat": "jewelry",
    "sub": null,
    "jeanLen": null,
    "price": 149.9,
    "color": "כסף / שחור",
    "color_en": "Silver / Black",
    "badge": "חדש · משובץ",
    "badge_en": "New · Iced",
    "sizes": [
      "7inch (17.8 ס״מ)"
    ],
    "colors": [
      {
        "he": "כסף / שחור",
        "en": "Silver / Black",
        "hex": "#1e2024",
        "img": "images/watermarked_img_1505909204908878_9f4bcf.webp",
        "closeupImg": "images/watermarked_img_4812333877003876_26d360.webp",
        "sideImg": "images/watermarked_img_7188822325552839_1f66dc.webp"
      }
    ],
    "img": "images/watermarked_img_1505909204908878_9f4bcf.webp",
    "views": [
      {
        "key": "front",
        "he": "חזית",
        "en": "Front"
      },
      {
        "key": "closeup",
        "he": "קלוז־אפ",
        "en": "Close-Up",
        "img": "images/watermarked_img_4812333877003876_26d360.webp"
      }
    ],
    "desc": "צמיד טניס כסוף משובץ זירקון עם תליוני תלתן באמייל שחור מבית TOPGRILLZ – כולל זווית חזית וקלוז־אפ על השיבוץ.",
    "desc_en": "TOPGRILLZ silver zirconia tennis bracelet with black enamel lucky clover charms (7 inch)."
  }
];
