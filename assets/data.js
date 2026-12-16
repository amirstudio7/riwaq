/* RIWAQ — demo catalogue data. Prices are consumer prices, VAT-inclusive (SAR). */
window.RQ_DATA = (function () {
  const C = {
    sand:  ['رملي', 'Sand', '#C8BEAE'],
    ivory: ['عاجي', 'Ivory', '#EFE7DA'],
    forest:['أخضر غامق', 'Forest', '#1B211D'],
    wood:  ['خشبي', 'Wood', '#9B795C'],
    clay:  ['طيني', 'Clay', '#B08968'],
    ash:   ['رمادي فاتح', 'Ash', '#B7B3AC'],
    olive: ['زيتوني', 'Olive', '#6E7457'],
    stone: ['حجري', 'Stone', '#8C8A85'],
    black: ['أسود', 'Black', '#2A2A28'],
    walnut:['جوز', 'Walnut', '#5A4032'],
    oak:   ['بلوطي', 'Oak', '#B08D57'],
    brass: ['نحاسي', 'Brass', '#A98955']
  };
  const M = {
    linen:  ['كتان', 'Linen'],
    cotton: ['قطن', 'Cotton'],
    leather:['جلد طبيعي', 'Full-grain leather'],
    oak:    ['خشب البلوط', 'Oak'],
    walnut: ['خشب الجوز', 'Walnut'],
    velvet: ['مخمل', 'Velvet'],
    rattan: ['راتان', 'Rattan'],
    stoneware:['فخار', 'Stoneware'],
    wool:   ['صوف', 'Wool'],
    marble: ['رخام', 'Marble'],
    brass:  ['نحاس', 'Brass']
  };
  const CATS = [
    { id:'living',  ar:'غرف المعيشة', en:'Living rooms', img:'102' },
    { id:'bedroom', ar:'غرف النوم',   en:'Bedrooms',     img:'003' },
    { id:'dining',  ar:'غرف الطعام',  en:'Dining rooms', img:'143' }
  ];
  const ALLCATS = CATS.concat([
    { id:'lighting', ar:'الإضاءة', en:'Lighting', img:'053' },
    { id:'tables',   ar:'الطاولات', en:'Tables',   img:'364' },
    { id:'storage',  ar:'التخزين', en:'Storage',   img:'186' },
    { id:'decor',    ar:'الديكور', en:'Decor',     img:'111' },
    { id:'rugs',     ar:'السجاد',  en:'Rugs',      img:'176' }
  ]);
  const P = [];
  function p(o) {
    const id = 'p' + String(P.length + 1).padStart(2, '0');
    P.push(Object.assign({ id: id, old: 0, rate: 4.7, rev: 12, tags: [] }, o));
  }

  /* ---------- living ---------- */
  p({ slug:'kanaba-sukoon-3', cat:'living', price:3499, stock:9, rate:4.9, rev:64, tags:['best','pick'],
      ar:'كنبة سكون ٣ مقاعد', en:'Sukoon 3-Seat Sofa', imgs:['091','010','108'],
      colors:[C.sand,C.ivory,C.olive], mats:[M.linen,M.cotton],
      sizes:[['٢٢٠ × ٩٥ × ٧٨ سم','220 × 95 × 78 cm'],['٢٤٠ × ٩٥ × ٧٨ سم','240 × 95 × 78 cm']],
      dar:'خط أفقي هادئ بوسائد عميقة وقاعدة منخفضة، تمنح الغرفة مساحة للتنفس. الكسوة كتان مغسول يزداد نعومة مع الوقت.',
      den:'A calm horizontal line with deep cushions and a low base that gives the room room to breathe. Washed linen that softens with time.' });
  p({ slug:'kanaba-sukoon-2', cat:'living', price:2890, stock:12, rate:4.8, rev:41, tags:['best'],
      ar:'كنبة سكون مقعدين', en:'Sukoon 2-Seat Sofa', imgs:['010','091','102'],
      colors:[C.sand,C.ash,C.forest], mats:[M.linen,M.velvet],
      sizes:[['١٦٠ × ٩٥ × ٧٨ سم','160 × 95 × 78 cm'],['١٨٠ × ٩٥ × ٧٨ سم','180 × 95 × 78 cm']],
      dar:'نسخة مصغّرة من سكون، مناسبة للمساحات الأضيق وللمجالس الصغيرة. نفس العمق ونفس الراحة.',
      den:'The compact reading of Sukoon, for tighter rooms and smaller majlis. Same depth, same comfort.' });
  p({ slug:'kanaba-raml', cat:'living', price:4250, stock:6, rate:4.7, rev:28,
      ar:'كنبة رَمل', en:'Raml Sofa', imgs:['108','239','346'],
      colors:[C.ivory,C.sand,C.stone], mats:[M.cotton,M.linen],
      sizes:[['٢٣٠ × ٩٨ × ٧٦ سم','230 × 98 × 76 cm']],
      dar:'أكتاف ناعمة وظهر منخفض بلا خطوط حادة، تخفي حجمها في الغرفة وتظهر دفئها في الاستخدام اليومي.',
      den:'Soft shoulders and a low back with no hard lines; it hides its size in the room and shows its warmth in daily use.' });
  p({ slug:'kanaba-hudoo', cat:'living', price:5900, stock:4, rate:4.9, rev:19, tags:['new'],
      ar:'كنبة هدوء', en:'Hudoo Sofa', imgs:['132','172','225'],
      colors:[C.olive,C.forest,C.walnut], mats:[M.velvet,M.linen],
      sizes:[['٢٤٠ × ١٠٠ × ٧٢ سم','240 × 100 × 72 cm']],
      dar:'مخمل ثقيل بلون زيتوني عميق، بقاعدة عريضة تجعل الجلوس الطويل مريحًا دون أن تفقد الغرفة توازنها.',
      den:'Heavy velvet in deep olive on a wide base that makes long sitting comfortable without unsettling the room.' });
  p({ slug:'kanaba-ofoq', cat:'living', price:6750, stock:3, rate:4.8, rev:11,
      ar:'كنبة أُفُق', en:'Ufuq Sofa', imgs:['334','275','355'],
      colors:[C.ivory,C.sand,C.ash], mats:[M.linen,M.cotton],
      sizes:[['٢٦٠ × ١٠٥ × ٧٠ سم','260 × 105 × 70 cm']],
      dar:'مساحة جلوس واسعة لثلاثة أو أربعة، بمقاعد منفصلة تجعل كل شخص في مكانه. مناسبة لغرف المعيشة المفتوحة.',
      den:'A generous seating span for three or four, with separate seats so each person has their place. Made for open living rooms.' });
  p({ slug:'kanaba-madar', cat:'living', price:3950, stock:7, rate:4.6, rev:33,
      ar:'كنبة مَدار', en:'Madar Sofa', imgs:['102','143','239'],
      colors:[C.sand,C.clay,C.ivory], mats:[M.cotton,M.linen],
      sizes:[['٢١٠ × ٩٢ × ٨٠ سم','210 × 92 × 80 cm']],
      dar:'خط منحنٍ خفيف في الذراعين يكسر استقامة الغرفة. قماش قطني بملمس خشن قليلًا يخفي أثر الاستخدام اليومي.',
      den:'A gentle curve at the arms breaks the straightness of the room. A slightly textured cotton that hides daily wear.' });
  p({ slug:'kanaba-zil', cat:'living', price:4600, stock:5, rate:4.7, rev:22,
      ar:'كنبة ظِل', en:'Zill Sofa', imgs:['194','216','172'],
      colors:[C.walnut,C.wood,C.stone], mats:[M.leather,M.linen],
      sizes:[['٢٢٥ × ٩٦ × ٧٤ سم','225 × 96 × 74 cm']],
      dar:'جلد طبيعي بلون الجوز، يكتسب لمعانًا خفيفًا مع السنوات. الإطار من خشب البلوط المصقول يدويًا.',
      den:'Full-grain leather in walnut that takes on a quiet sheen over the years, on a hand-finished oak frame.' });
  p({ slug:'kanaba-ghayma', cat:'living', price:7200, stock:2, rate:5.0, rev:8, tags:['new'],
      ar:'كنبة غيمة', en:'Ghayma Sofa', imgs:['225','355','334'],
      colors:[C.ivory,C.ash,C.sand], mats:[M.velvet,M.cotton],
      sizes:[['٢٨٠ × ١١٠ × ٦٨ سم','280 × 110 × 68 cm']],
      dar:'أعمق مقعد في المجموعة، بوسائد قابلة للفك والغسل. تأخذ شكل من يجلس عليها ببطء.',
      den:'The deepest seat in the collection, with removable washable covers. It takes the shape of whoever sits, slowly.' });
  p({ slug:'kanaba-sitar', cat:'living', price:5150, stock:5, rate:4.7, rev:16,
      ar:'كنبة سِتار', en:'Sitar Sofa', imgs:['346','108','275'],
      colors:[C.stone,C.ash,C.forest], mats:[M.linen,M.wool],
      sizes:[['٢٣٥ × ٩٤ × ٧٦ سم','235 × 94 × 76 cm']],
      dar:'قماش صوفي بخطوط رأسية دقيقة يعطي إحساسًا بالستارة في الغرفة. هادئة بلونها، غنية بملمسها.',
      den:'A wool cloth with fine vertical lines that reads like drapery in the room. Quiet in colour, rich in texture.' });
  p({ slug:'kanaba-nasma', cat:'living', price:3750, stock:10, rate:4.6, rev:37,
      ar:'كنبة نَسمة', en:'Nasma Sofa', imgs:['239','010','102'],
      colors:[C.ivory,C.sand,C.clay], mats:[M.cotton,M.linen],
      sizes:[['٢٠٠ × ٩٠ × ٧٨ سم','200 × 90 × 78 cm']],
      dar:'أرجل خشبية ظاهرة وقاعدة مرتفعة، تجعل الغرفة تبدو أوسع وتسهّل التنظيف تحتها.',
      den:'Exposed wooden legs and a raised base that make the room feel wider and the floor easy to keep.' });
  p({ slug:'kanaba-rukn', cat:'living', price:8400, stock:2, rate:4.8, rev:6,
      ar:'كنبة رُكن', en:'Rukn Corner Sofa', imgs:['355','225','334'],
      colors:[C.sand,C.ivory,C.olive], mats:[M.linen,M.cotton],
      sizes:[['٣٠٠ × ٢٠٠ × ٧٤ سم','300 × 200 × 74 cm']],
      dar:'ركنية بخمس مقاعد، تُفكّ إلى قطعتين لتنتقل معك بين المنازل. الوسائد الطرفية مغناطيسية فلا تنزلق.',
      den:'A five-seat corner that splits into two pieces so it can move house with you. Magnetic end cushions that do not slip.' });
  p({ slug:'sofa-bed-layl', cat:'living', price:4650, stock:4, rate:4.5, rev:9,
      ar:'كنبة سرير ليل', en:'Layl Sofa Bed', imgs:['275','108','172'],
      colors:[C.ash,C.stone,C.sand], mats:[M.cotton,M.velvet],
      sizes:[['٢١٠ × ٩٥ × ٧٨ سم','210 × 95 × 78 cm']],
      dar:'تفتح بضغطة واحدة إلى سرير ١٤٠ سم لضيف الليلة. الظهر مبطن فلا تشعر بالفرق في وضع الجلوس.',
      den:'Opens in one motion into a 140 cm bed for the night guest. The padded back means sitting feels no different.' });
  p({ slug:'kanaba-majlis', cat:'living', price:6250, stock:3, rate:4.7, rev:12,
      ar:'كنبة مجلس', en:'Majlis Sofa', imgs:['143','098','219'],
      colors:[C.wood,C.walnut,C.forest], mats:[M.velvet,M.leather],
      sizes:[['٢٥٠ × ٩٠ × ٧٤ سم','250 × 90 × 74 cm']],
      dar:'جلوس منخفض ومسند طويل بلا ذراعين، على طريقة المجلس الخليجي، بلمسة معاصرة في الحشوة.',
      den:'Low seating with a long continuous back and no arms, in the Gulf majlis manner, with a contemporary cushion.' });
  p({ slug:'kanaba-tawil', cat:'living', price:9850, stock:1, rate:5.0, rev:4, tags:['new'],
      ar:'كنبة طويل', en:'Tawil Long Sofa', imgs:['216','194','385'],
      colors:[C.walnut,C.stone,C.black], mats:[M.leather,M.wool],
      sizes:[['٣٢٠ × ١٠٠ × ٧٢ سم','320 × 100 × 72 cm']],
      dar:'ثلاثة أمتار من الجلد والخشب، تُصنع بالطلب على مقاس الجدار. تُسلّم بعد ستة أسابيع من الاعتماد.',
      den:'Three metres of leather and wood, made to the wall on request and delivered six weeks after approval.' });
  p({ slug:'kanaba-bahr', cat:'living', price:5450, stock:5, rate:4.6, rev:14,
      ar:'كنبة بحر', en:'Bahr Sofa', imgs:['385','132','355'],
      colors:[C.stone,C.ash,C.ivory], mats:[M.linen,M.cotton],
      sizes:[['٢٤٠ × ٩٦ × ٧٦ سم','240 × 96 × 76 cm']],
      dar:'لون حجري بارد يوازن الأرضيات الخشبية الدافئة. الوسائد الخلفية مائلة قليلًا لراحة الرقبة.',
      den:'A cool stone tone that balances warm wooden floors, with back cushions angled slightly for the neck.' });
  p({ slug:'kanaba-dif', cat:'living', price:3290, stock:11, rate:4.4, rev:26,
      ar:'كنبة دِفء', en:'Dif Sofa', imgs:['172','108','239'],
      colors:[C.clay,C.sand,C.wood], mats:[M.cotton,M.linen],
      sizes:[['١٨٥ × ٨٨ × ٧٦ سم','185 × 88 × 76 cm']],
      dar:'مدخل لطيف إلى المجموعة: مقعدان، قماش قطني، وسعر يسمح بالتجربة دون تنازل عن الخامة.',
      den:'A gentle entry into the collection: two seats, cotton cloth, and a price that allows trying without giving up the material.' });

  /* ---------- armchairs (living) ---------- */
  p({ slug:'kursi-watheer', cat:'living', price:1850, stock:14, rate:4.8, rev:52, tags:['best'],
      ar:'كرسي وثير', en:'Watheer Armchair', imgs:['030','052','163'],
      colors:[C.forest,C.olive,C.sand], mats:[M.velvet,M.leather],
      sizes:[['٧٨ × ٨٥ × ٧٢ سم','78 × 85 × 72 cm']],
      dar:'كرسي بقاعدة دائرية وحشوة سميكة، يدور ٣٦٠ درجة ليلتفت إلى من حوله دون أن يتحرك.',
      den:'A round-based chair with dense padding that turns a full circle to face whoever is around it.' });
  p({ slug:'kursi-rukn', cat:'living', price:1650, stock:9, rate:4.6, rev:31,
      ar:'كرسي رُكن', en:'Rukn Chair', imgs:['052','163','030'],
      colors:[C.sand,C.stone,C.ivory], mats:[M.linen,M.cotton],
      sizes:[['٨٠ × ٨٢ × ٧٥ سم','80 × 82 × 75 cm']],
      dar:'كرسي منخفض لزاوية القراءة، بمسند ذراعين عريضين يكفيان لوضع كتاب أو فنجان.',
      den:'A low chair for the reading corner, with arms wide enough for a book or a cup.' });
  p({ slug:'kursi-safa', cat:'living', price:2150, stock:6, rate:4.7, rev:18,
      ar:'كرسي صفا', en:'Safa Armchair', imgs:['223','334','112'],
      colors:[C.ivory,C.sand,C.ash], mats:[M.linen,M.wool],
      sizes:[['٨٤ × ٨٨ × ٧٤ سم','84 × 88 × 74 cm']],
      dar:'خطوط ناعمة بلا زوايا حادة، مناسب لغرفة فيها أطفال. الكسوة قابلة للفك بالكامل.',
      den:'Soft lines with no sharp corners, suited to a room with children. The cover comes off completely.' });
  p({ slug:'kursi-marfa', cat:'living', price:1490, stock:16, rate:4.5, rev:44, tags:['best'],
      ar:'كرسي مَرفأ', en:'Marfa Armchair', imgs:['112','052','305'],
      colors:[C.stone,C.ash,C.sand], mats:[M.cotton,M.linen],
      sizes:[['٧٦ × ٨٠ × ٧٢ سم','76 × 80 × 72 cm']],
      dar:'أبسط كرسي في المجموعة وأكثرها مبيعًا. هيكل خشبي ظاهر ووسادة واحدة، بلا تفاصيل زائدة.',
      den:'The simplest chair in the collection and the best selling: an exposed wooden frame, one cushion, nothing extra.' });
  p({ slug:'kursi-qurb', cat:'living', price:1950, stock:8, rate:4.6, rev:23,
      ar:'كرسي قُرب', en:'Qurb Chair', imgs:['305','332','030'],
      colors:[C.walnut,C.wood,C.black], mats:[M.leather,M.oak],
      sizes:[['٧٤ × ٨٢ × ٧٠ سم','74 × 82 × 70 cm']],
      dar:'جلد طبيعي على هيكل بلوط، يتشكل مع الجلسة الأولى ويحتفظ بأثرها.',
      den:'Full-grain leather on an oak frame that takes shape at the first sitting and keeps the mark of it.' });
  p({ slug:'kursi-hudo', cat:'living', price:2350, stock:5, rate:4.7, rev:15,
      ar:'كرسي هُدو', en:'Hudo Chair', imgs:['332','194','305'],
      colors:[C.walnut,C.clay,C.forest], mats:[M.leather,M.velvet],
      sizes:[['٨٢ × ٨٦ × ٧٤ سم','82 × 86 × 74 cm']],
      dar:'مسند ظهر مرتفع يسند الكتفين، لمن يجلس طويلًا. الجلد يزداد ليونة مع الاستخدام.',
      den:'A high back that supports the shoulders for long sitting. The leather softens with use.' });
  p({ slug:'kursi-hadaqa', cat:'living', price:2650, stock:4, rate:4.8, rev:7, tags:['new'],
      ar:'كرسي حدقة', en:'Hadaqa Pod Chair', imgs:['380','223','112'],
      colors:[C.stone,C.ash,C.olive], mats:[M.wool,M.velvet],
      sizes:[['٩٠ × ٩٠ × ٧٦ سم','90 × 90 × 76 cm']],
      dar:'كرسي بيضاوي يحتضن الجالس، بعزل صوتي خفيف في الحشوة يجعل زاويته أهدأ من الغرفة.',
      den:'An oval chair that holds the sitter, with a light acoustic layer in the padding that makes its corner quieter than the room.' });

  /* ---------- dining ---------- */
  p({ slug:'tawla-athar', cat:'dining', price:1290, stock:18, rate:4.8, rev:71, tags:['best','pick'],
      ar:'طاولة أثر', en:'Athar Side Table', imgs:['364','122','365'],
      colors:[C.oak,C.walnut], mats:[M.oak,M.walnut],
      sizes:[['٤٥ × ٤٥ × ٥٠ سم','45 × 45 × 50 cm'],['٥٥ × ٥٥ × ٥٠ سم','55 × 55 × 50 cm']],
      dar:'طاولة جانبية دائرية من قطعة خشب واحدة، تحتفظ بعقدها وأثر المنشار. لا نسختان منها متطابقتان.',
      den:'A round side table from a single piece of timber that keeps its knots and saw marks. No two are identical.' });
  p({ slug:'tawla-majlis', cat:'dining', price:4900, stock:5, rate:4.7, rev:17,
      ar:'طاولة مجلس', en:'Majlis Table', imgs:['219','373','336'],
      colors:[C.walnut,C.oak], mats:[M.walnut,M.oak],
      sizes:[['٢٠٠ × ١٠٠ × ٧٦ سم','200 × 100 × 76 cm'],['٢٤٠ × ١٠٠ × ٧٦ سم','240 × 100 × 76 cm']],
      dar:'سطح جوز بعرض لوحين فقط، وحافة مشطوفة يدويًا. تتسع لثمانية بلا أرجل في المنتصف.',
      den:'A walnut top of just two boards with a hand-bevelled edge. Seats eight with no legs in the middle.' });
  p({ slug:'tawla-sufra-nukhba', cat:'dining', price:6400, stock:3, rate:4.9, rev:9, tags:['new'],
      ar:'طاولة سُفرة نُخبة', en:'Nukhba Dining Table', imgs:['143','098','219'],
      colors:[C.walnut,C.black], mats:[M.walnut,M.marble],
      sizes:[['٢٦٠ × ١١٠ × ٧٦ سم','260 × 110 × 76 cm']],
      dar:'سطح رخامي على قاعدة خشبية مفتوحة، تجمع بين ثقل الحجر وخفة القاعدة.',
      den:'A marble top on an open wooden base: the weight of stone with the lightness of the frame.' });
  p({ slug:'tawla-sufra-raseef', cat:'dining', price:3800, stock:7, rate:4.6, rev:24,
      ar:'طاولة سُفرة رَصيف', en:'Raseef Dining Table', imgs:['336','302','130'],
      colors:[C.oak,C.wood], mats:[M.oak],
      sizes:[['١٨٠ × ٩٠ × ٧٥ سم','180 × 90 × 75 cm'],['٢٠٠ × ٩٥ × ٧٥ سم','200 × 95 × 75 cm']],
      dar:'طاولة بلوط بخطوط مستقيمة وأرجل مربعة، تُصنع بمقاس الغرفة عند الطلب.',
      den:'A straight-lined oak table with square legs, made to the room on request.' });
  p({ slug:'kursi-taaam-sanad', cat:'dining', price:690, stock:24, rate:4.7, rev:88, tags:['best'],
      ar:'كرسي طعام سَند', en:'Sanad Dining Chair', imgs:['040','340','130'],
      colors:[C.oak,C.walnut], mats:[M.oak,M.cotton],
      sizes:[['٤٦ × ٥٢ × ٨٢ سم','46 × 52 × 82 cm']],
      dar:'كرسي خفيف بمقعد قطني، يمكن رفعه بيد واحدة. يُكدّس فوق بعضه في الخزانة.',
      den:'A light chair with a cotton seat that lifts with one hand and stacks in the cupboard.' });
  p({ slug:'kursi-taaam-khutwa', cat:'dining', price:740, stock:20, rate:4.5, rev:57,
      ar:'كرسي طعام خُطوة', en:'Khutwa Dining Chair', imgs:['340','040','330'],
      colors:[C.walnut,C.wood,C.black], mats:[M.walnut,M.linen],
      sizes:[['٤٨ × ٥٤ × ٨٤ سم','48 × 54 × 84 cm']],
      dar:'ظهر منحوت قليلًا عند الكتفين، يريح من يجلس طويلًا على طاولة العشاء.',
      den:'A slightly carved back at the shoulders that rests whoever sits long at dinner.' });
  p({ slug:'tawla-dima', cat:'dining', price:5250, stock:4, rate:4.8, rev:13,
      ar:'طاولة طعام دِيمة', en:'Dima Dining Table', imgs:['098','143','373'],
      colors:[C.oak,C.walnut], mats:[M.oak,M.marble],
      sizes:[['٢٢٠ × ١٠٠ × ٧٥ سم','220 × 100 × 75 cm']],
      dar:'قاعدة على شكل حرف A تفتح المساحة تحت الطاولة، فلا تصطدم الأرجل بالكراسي.',
      den:'An A-shaped base that opens the space under the table so legs never meet chairs.' });
  p({ slug:'taqm-waha', cat:'dining', price:8900, stock:2, rate:4.9, rev:5, tags:['new'],
      ar:'طقم طعام واحة', en:'Waha Dining Set', imgs:['373','219','302'],
      colors:[C.walnut,C.oak], mats:[M.walnut,M.cotton],
      sizes:[['طاولة ٢٤٠ سم + ٦ كراسي','240 cm table + 6 chairs']],
      dar:'طاولة وستة كراسي متناسقة، تُسلّم مجمّعة. الخشب معالج ضد رطوبة الصيف في الساحل.',
      den:'A table and six matched chairs, delivered assembled. The wood is treated against coastal summer humidity.' });
  p({ slug:'tawla-ghurfa-saghira', cat:'dining', price:2950, stock:8, rate:4.4, rev:21,
      ar:'طاولة طعام صغيرة', en:'Compact Dining Table', imgs:['130','330','336'],
      colors:[C.oak,C.ivory], mats:[M.oak],
      sizes:[['١٢٠ × ٨٠ × ٧٥ سم','120 × 80 × 75 cm']],
      dar:'للمطبخ أو الشقة الصغيرة: أربعة يجلسون بلا تضايق، وتُطوى إلى ٨٠ سم عند الحاجة.',
      den:'For the kitchen or the small flat: four sit without crowding, and it folds to 80 cm when needed.' });
  p({ slug:'tawla-baha', cat:'dining', price:4100, stock:6, rate:4.6, rev:12,
      ar:'طاولة باحة', en:'Baha Outdoor Table', imgs:['302','330','373'],
      colors:[C.stone,C.wood], mats:[M.oak,M.stoneware],
      sizes:[['١٦٠ × ٩٠ × ٧٤ سم','160 × 90 × 74 cm']],
      dar:'خشب بلوط معالج للخارج، يتحمل الشمس والرشّ الخفيف. تُخزّن في الشتاء مغطاة.',
      den:'Treated oak for outdoors that takes sun and light spray. Covered storage in winter.' });
  p({ slug:'kursi-taaam-mays', cat:'dining', price:820, stock:15, rate:4.5, rev:34,
      ar:'كرسي طعام مَيس', en:'Mays Dining Chair', imgs:['330','340','040'],
      colors:[C.ivory,C.sand,C.oak], mats:[M.linen,M.oak],
      sizes:[['٤٧ × ٥٣ × ٨٣ سم','47 × 53 × 83 cm']],
      dar:'مقعد مبطن بلون عاجي على هيكل خشبي رفيع، يعطي الطاولة إحساسًا أخف.',
      den:'An ivory upholstered seat on a slim wooden frame that makes the table feel lighter.' });

  /* ---------- bedroom ---------- */
  p({ slug:'sareer-sakina', cat:'bedroom', price:4300, stock:6, rate:4.8, rev:29, tags:['best'],
      ar:'سرير سَكينة', en:'Sakina Bed', imgs:['003','018','085'],
      colors:[C.sand,C.ivory,C.stone], mats:[M.linen,M.oak],
      sizes:[['١٦٠ × ٢٠٠ سم (كوين)','160 × 200 cm (Queen)'],['١٨٠ × ٢٠٠ سم (كينج)','180 × 200 cm (King)']],
      dar:'ظهر منخفض مبطن بالكتان وقاعدة خشبية مرتفعة قليلًا، تترك تحت السرير مساحة للهواء.',
      den:'A low linen-upholstered headboard on a slightly raised wooden base that lets air under the bed.' });
  p({ slug:'sareer-ghafwa', cat:'bedroom', price:3600, stock:9, rate:4.6, rev:35,
      ar:'سرير غَفوة', en:'Ghafwa Bed', imgs:['018','085','106'],
      colors:[C.ivory,C.ash,C.wood], mats:[M.oak,M.cotton],
      sizes:[['١٦٠ × ٢٠٠ سم (كوين)','160 × 200 cm (Queen)']],
      dar:'سرير خشبي بلا تنجيد، بخطوط نظيفة تناسب الغرف الصغيرة. يُجمّع في نصف ساعة.',
      den:'An unupholstered wooden bed with clean lines for smaller rooms. Assembles in half an hour.' });
  p({ slug:'sareer-layla', cat:'bedroom', price:5400, stock:4, rate:4.9, rev:14, tags:['new'],
      ar:'سرير ليلة', en:'Layla Bed', imgs:['293','299','350'],
      colors:[C.stone,C.sand,C.forest], mats:[M.velvet,M.linen],
      sizes:[['١٨٠ × ٢٠٠ سم (كينج)','180 × 200 cm (King)'],['٢٠٠ × ٢٠٠ سم','200 × 200 cm']],
      dar:'ظهر مرتفع مبطّن بالمخمل مع خياطة رأسية، يعطي الغرفة نقطة تركيز واحدة واضحة.',
      den:'A tall velvet headboard with vertical stitching that gives the room one clear point of focus.' });
  p({ slug:'sareer-rakha', cat:'bedroom', price:6900, stock:3, rate:4.8, rev:8,
      ar:'سرير رَخاء', en:'Rakha Bed', imgs:['350','299','388'],
      colors:[C.walnut,C.stone], mats:[M.leather,M.walnut],
      sizes:[['١٨٠ × ٢٠٠ سم (كينج)','180 × 200 cm (King)']],
      dar:'إطار جلد وخشب جوز، مع مسند ظهر عريض يصلح للقراءة قبل النوم.',
      den:'A leather and walnut frame with a wide back that works for reading before sleep.' });
  p({ slug:'taqm-mafarsh-kattan', cat:'bedroom', price:590, stock:30, rate:4.7, rev:96, tags:['best'],
      ar:'طقم مفارش كتان', en:'Linen Bedding Set', imgs:['011','110','106'],
      colors:[C.ivory,C.sand,C.stone], mats:[M.linen],
      sizes:[['كوين — ٤ قطع','Queen — 4 pieces'],['كينج — ٤ قطع','King — 4 pieces']],
      dar:'كتان مغسول بوزن ١٦٥ غرامًا، يبرد في الصيف ويدفئ في الشتاء. يتحسن مع كل غسلة.',
      den:'Washed linen at 165 gsm that cools in summer and warms in winter, better with every wash.' });
  p({ slug:'sareer-rawaa', cat:'bedroom', price:4750, stock:5, rate:4.5, rev:11,
      ar:'سرير رَواء', en:'Rawaa Bed', imgs:['085','003','281'],
      colors:[C.ivory,C.ash,C.sand], mats:[M.cotton,M.oak],
      sizes:[['١٦٠ × ٢٠٠ سم (كوين)','160 × 200 cm (Queen)']],
      dar:'خطوط أفقية هادئة وتنجيد قطني ناعم، بلا أزرار ولا تفاصيل تُشتّت النوم.',
      den:'Quiet horizontal lines and soft cotton upholstery, with no buttons or detail to distract sleep.' });
  p({ slug:'sareer-hulm', cat:'bedroom', price:3980, stock:7, rate:4.4, rev:19,
      ar:'سرير حُلم', en:'Hulm Bed', imgs:['281','141','003'],
      colors:[C.ash,C.stone,C.ivory], mats:[M.cotton,M.velvet],
      sizes:[['١٦٠ × ٢٠٠ سم (كوين)','160 × 200 cm (Queen)']],
      dar:'ظهر مبطّن بقماش قطني بسيط، يُفكّ ويُغسل. مناسب لغرف الضيوف والأطفال.',
      den:'A simple cotton-upholstered headboard that unfastens and washes. Suited to guest and children rooms.' });
  p({ slug:'tasreeha-noor', cat:'bedroom', price:2450, stock:6, rate:4.6, rev:13,
      ar:'تسريحة نور', en:'Noor Dresser', imgs:['115','262','069'],
      colors:[C.oak,C.walnut,C.ivory], mats:[M.oak,M.brass],
      sizes:[['١٢٠ × ٤٥ × ٧٨ سم','120 × 45 × 78 cm']],
      dar:'ستة أدراج بمقابض نحاسية، على ارتفاع مريح للوقوف. السطح يتحمل أثر العطر والماء.',
      den:'Six drawers with brass pulls at a comfortable standing height. The top takes perfume and water marks.' });
  p({ slug:'komodino-sitr', cat:'bedroom', price:1890, stock:8, rate:4.5, rev:22,
      ar:'كومودينو سِتر', en:'Sitr Nightstand', imgs:['069','106','115'],
      colors:[C.oak,C.walnut], mats:[M.oak],
      sizes:[['٤٥ × ٤٠ × ٥٥ سم','45 × 40 × 55 cm']],
      dar:'درجان بلا مقابض، يُفتحان بضغطة. يكفيانه كتاب وهاتف وكوب ماء.',
      den:'Two handle-less drawers that open with a push, enough for a book, a phone and a glass of water.' });
  p({ slug:'sareer-rawda', cat:'bedroom', price:5900, stock:3, rate:4.7, rev:6,
      ar:'سرير روضة', en:'Rawda Bed', imgs:['299','293','350'],
      colors:[C.forest,C.stone,C.sand], mats:[M.velvet,M.linen],
      sizes:[['٢٠٠ × ٢٠٠ سم','200 × 200 cm']],
      dar:'أكبر مقاس في المجموعة، بظهر يمتد على عرض الحائط خلفه. يُصنع بالطلب.',
      den:'The largest in the collection, with a headboard that runs the width of the wall behind it. Made to order.' });
  p({ slug:'sareer-atfal-nawa', cat:'bedroom', price:2790, stock:10, rate:4.4, rev:17,
      ar:'سرير نَوى', en:'Nawa Bed', imgs:['262','141','281'],
      colors:[C.ivory,C.sand,C.ash], mats:[M.cotton,M.oak],
      sizes:[['١٢٠ × ٢٠٠ سم','120 × 200 cm'],['١٤٠ × ٢٠٠ سم','140 × 200 cm']],
      dar:'سرير بمقاس فردي واسع، بحافة مستديرة كاملة وحواف محمية للأطفال.',
      den:'A wide single bed with fully rounded edges and protected corners for children.' });
  p({ slug:'mafarsh-sawf', cat:'bedroom', price:890, stock:22, rate:4.6, rev:41,
      ar:'بطانية صوف', en:'Wool Throw', imgs:['110','011','106'],
      colors:[C.sand,C.olive,C.stone], mats:[M.wool],
      sizes:[['١٣٠ × ١٨٠ سم','130 × 180 cm']],
      dar:'صوف منسوج على نول يدوي، ثقيلة بدرجة تدفئ ولا تثقّل. تنتهي بأهداب معقودة يدويًا.',
      den:'Handloom wool, heavy enough to warm without weighing down, finished with hand-knotted fringe.' });

  /* ---------- lighting ---------- */
  p({ slug:'misbah-atheer', cat:'lighting', price:890, stock:18, rate:4.7, rev:47, tags:['best'],
      ar:'مصباح أثير', en:'Atheer Table Lamp', imgs:['053','187','102'],
      colors:[C.ivory,C.stone,C.brass], mats:[M.brass,M.linen],
      sizes:[['قطر ٣٢ × ارتفاع ٤٨ سم','32 dia × 48 h cm']],
      dar:'ضوء دافئ ٢٧٠٠ كلفن يمر عبر ظل كتان، يوزّع الضوء على الجدار بدل أن يوجّهه في العين.',
      den:'A warm 2700K glow through a linen shade that spreads onto the wall instead of into the eye.' });
  p({ slug:'misbah-jathwa', cat:'lighting', price:1150, stock:11, rate:4.6, rev:23,
      ar:'مصباح جَذوة', en:'Jathwa Floor Lamp', imgs:['187','053','097'],
      colors:[C.black,C.brass], mats:[M.brass,M.oak],
      sizes:[['ارتفاع ١٦٠ سم','160 cm high']],
      dar:'مصباح أرضي نحيف بقاعدة بلوط، يضيء زاوية القراءة دون أن يأخذ مساحة أرضية.',
      den:'A slim floor lamp on an oak base that lights the reading corner without taking floor space.' });
  p({ slug:'misbah-siraj', cat:'lighting', price:760, stock:14, rate:4.5, rev:29,
      ar:'مصباح سِراج', en:'Siraj Pendant', imgs:['287','097','053'],
      colors:[C.brass,C.black], mats:[M.brass],
      sizes:[['قطر ٢٨ سم + سلك ٢ م','28 cm dia + 2 m cord']],
      dar:'معلّق بسيط بلمبة مكشوفة، يصلح للطاولة أو المدخل. ارتفاعه قابل للتعديل من السلك.',
      den:'A simple pendant with an exposed bulb for a table or an entry. Height adjusts on the cord.' });

  /* ---------- tables ---------- */
  p({ slug:'tawla-dif', cat:'tables', price:1750, stock:9, rate:4.7, rev:32, tags:['best'],
      ar:'طاولة قهوة دِفء', en:'Dif Coffee Table', imgs:['088','364','122'],
      colors:[C.oak,C.walnut], mats:[M.oak,M.marble],
      sizes:[['١١٠ × ٦٠ × ٣٨ سم','110 × 60 × 38 cm']],
      dar:'سطح منخفض بدرج مخفي للريموت، وحافة مستديرة تمرّ تحتها اليد بلا أثر.',
      den:'A low top with a hidden drawer for the remote and a rounded edge that passes under the hand cleanly.' });
  p({ slug:'tawla-hajar', cat:'tables', price:890, stock:16, rate:4.5, rev:38,
      ar:'طاولة جانبية حَجر', en:'Hajar Side Table', imgs:['365','122','088'],
      colors:[C.stone,C.wood], mats:[M.stoneware,M.oak],
      sizes:[['قطر ٤٠ × ارتفاع ٤٥ سم','40 dia × 45 h cm']],
      dar:'قاعدة فخارية ثقيلة بلا حركة، وسطخ خشبي يُفكّ للتنظيف.',
      den:'A heavy stoneware base that will not shift, with a wooden top that lifts off for cleaning.' });
  p({ slug:'tawla-marmar', cat:'tables', price:2450, stock:5, rate:4.8, rev:14,
      ar:'طاولة قهوة مَرمَر', en:'Marmar Coffee Table', imgs:['122','088','364'],
      colors:[C.ivory,C.stone], mats:[M.marble,M.brass],
      sizes:[['١٢٠ × ٧٠ × ٤٠ سم','120 × 70 × 40 cm']],
      dar:'رخام بعرق رمادي خفيف على قاعدة نحاسية رفيعة، تُظهر الفراغ تحت السطح.',
      den:'Marble with a light grey vein on a slim brass base that shows the space beneath.' });
  p({ slug:'tawla-madkhal', cat:'tables', price:1950, stock:6, rate:4.6, rev:18,
      ar:'طاولة مدخل رِواق', en:'Riwaq Console', imgs:['362','115','122'],
      colors:[C.walnut,C.oak], mats:[M.walnut,M.brass],
      sizes:[['١٢٠ × ٣٥ × ٨٠ سم','120 × 35 × 80 cm']],
      dar:'نحيفة بما يكفي لمدخل ضيق، بعمق يكفي لمفتاح ومرآة ومصباح صغير.',
      den:'Slim enough for a narrow entry, deep enough for keys, a mirror and a small lamp.' });

  /* ---------- storage ---------- */
  p({ slug:'maktaba-omq', cat:'storage', price:2600, stock:7, rate:4.7, rev:21,
      ar:'مكتبة عُمق', en:'Omq Bookcase', imgs:['186','375','197'],
      colors:[C.oak,C.walnut], mats:[M.oak],
      sizes:[['١٨٠ × ٣٥ × ٢٠٠ سم','180 × 35 × 200 cm']],
      dar:'أرفف بعمق ٣٥ سم تكفي للملفات والكتب الكبيرة، ومثبتة على الحائط بمثبت مخفي.',
      den:'Shelves 35 cm deep for files and large books, fixed to the wall with hidden brackets.' });
  p({ slug:'khizana-sitr', cat:'storage', price:3450, stock:4, rate:4.6, rev:12,
      ar:'خزانة سِتر', en:'Sitr Cabinet', imgs:['375','186','115'],
      colors:[C.walnut,C.ivory], mats:[M.walnut,M.brass],
      sizes:[['١٠٠ × ٤٥ × ١٨٠ سم','100 × 45 × 180 cm']],
      dar:'أبواب بمفصلات مخفية وإغلاق هادئ، تُخفي ما بداخلها بلا ضجيج.',
      den:'Doors on hidden hinges with a quiet close that hide what is inside without noise.' });

  /* ---------- decor ---------- */
  p({ slug:'mazhariya-teen', cat:'decor', price:320, stock:26, rate:4.6, rev:63, tags:['best'],
      ar:'مزهرية طين', en:'Teen Vase', imgs:['111','041','103'],
      colors:[C.sand,C.clay,C.ivory], mats:[M.stoneware],
      sizes:[['ارتفاع ٢٨ سم','28 cm high'],['ارتفاع ٣٨ سم','38 cm high']],
      dar:'فخار مشكّل على الدولاب، بملمس غير مصقول يظهر أثر اليد.',
      den:'Wheel-thrown stoneware with an unpolished surface that keeps the mark of the hand.' });
  p({ slug:'taqm-mazahriyat', cat:'decor', price:450, stock:19, rate:4.7, rev:44,
      ar:'طقم مزهريات ثلاثية', en:'Trio Vase Set', imgs:['103','233','041'],
      colors:[C.ivory,C.sand], mats:[M.stoneware],
      sizes:[['١٦ + ٢٢ + ٣٠ سم','16 + 22 + 30 cm']],
      dar:'ثلاث ارتفاعات تُجمع معًا على رف واحد، تُباع كطقم وتُستخدم منفردة.',
      den:'Three heights that group on one shelf, sold as a set and used apart.' });
  p({ slug:'mazhariya-sawad', cat:'decor', price:390, stock:12, rate:4.5, rev:27,
      ar:'مزهرية سَواد', en:'Sawad Vase', imgs:['119','379','323'],
      colors:[C.black,C.stone], mats:[M.stoneware],
      sizes:[['ارتفاع ٣٤ سم','34 cm high']],
      dar:'سطح مطفي بلون فحمي، يعطي الغرفة نقطة ثقل صغيرة وسط الألوان الفاتحة.',
      den:'A matte charcoal surface that gives a pale room one small point of weight.' });

  /* ---------- rugs ---------- */
  p({ slug:'sajjada-naseej', cat:'rugs', price:1850, stock:8, rate:4.8, rev:25,
      ar:'سجادة نَسيج', en:'Naseej Rug', imgs:['176','195','170'],
      colors:[C.sand,C.stone,C.clay], mats:[M.wool],
      sizes:[['٢٠٠ × ٣٠٠ سم','200 × 300 cm'],['٢٥٠ × ٣٥٠ سم','250 × 350 cm']],
      dar:'صوف منسوج يدويًا بكثافة متوسطة، تُثبّت الأرضية ولا تبتلع الأثاث.',
      den:'Handwoven wool at medium density that grounds the floor without swallowing the furniture.' });
  p({ slug:'sajjada-athariya', cat:'rugs', price:2950, stock:3, rate:4.9, rev:9, tags:['new'],
      ar:'سجادة أثرية', en:'Athariya Rug', imgs:['195','170','272'],
      colors:[C.clay,C.wood,C.stone], mats:[M.wool],
      sizes:[['٢٥٠ × ٣٥٠ سم','250 × 350 cm']],
      dar:'نقشة مستوحاة من سجاد المنطقة الوسطى، بألوان نباتية تُصبغ على الصوف قبل النسج.',
      den:'A pattern drawn from central-region weaving, in plant dyes set into the wool before it is woven.' });

  return {
    products: P, cats: CATS, allCats: ALLCATS,
    coupons: [
      { code:'SAVE10',  type:'pct',  value:10, min:0,   ar:'خصم ١٠٪ على قيمة المنتجات قبل الضريبة', en:'10% off the pre-tax merchandise value', active:true,  uses:38 },
      { code:'RIWAQ15', type:'pct',  value:15, min:2000, ar:'خصم ١٥٪ للطلبات فوق ٢٠٠٠ ر.س', en:'15% off orders above SAR 2,000', active:true, uses:12 },
      { code:'WELCOME50', type:'amt', value:50, min:0,   ar:'خصم ٥٠ ر.س للعميل الجديد', en:'SAR 50 off for a new customer', active:true, uses:64 },
      { code:'FREESHIP', type:'ship', value:0, min:0,    ar:'شحن مجاني داخل المملكة', en:'Free shipping inside the Kingdom', active:true, uses:21 }
    ],
    zones: [
      { id:'riyadh', ar:'الرياض', en:'Riyadh', fee:0,  days:'١–٢', daysEn:'1–2', freeOver:0 },
      { id:'jeddah', ar:'جدة ومكة', en:'Jeddah & Makkah', fee:35, days:'٢–٣', daysEn:'2–3', freeOver:1500 },
      { id:'dammam', ar:'الدمام والخبر', en:'Dammam & Khobar', fee:35, days:'٢–٤', daysEn:'2–4', freeOver:1500 },
      { id:'other',  ar:'بقية مناطق المملكة', en:'Other regions', fee:60, days:'٣–٥', daysEn:'3–5', freeOver:2500 }
    ],
    vatRate: 0.15,
    contact: {
      phone: '+201108932566', phoneShow: '+20 110 893 2566',
      addressAr: 'الرياض، حي الملقا، طريق الأمير محمد بن سلمان',
      addressEn: 'Riyadh, Al-Malqa, Prince Mohammed bin Salman Rd',
      hoursAr: 'السبت – الخميس، ٩:٠٠ ص – ٩:٠٠ م',
      hoursEn: 'Sat – Thu, 9:00 AM – 9:00 PM',
      fridayAr: 'الجمعة: مغلق', fridayEn: 'Friday: closed',
      noteAr: 'رقم الواتساب والعنوان تجريبيان في هذه النسخة، ويُستبدلان ببيانات المعرض قبل الإطلاق.',
      noteEn: 'The WhatsApp number and address are placeholders in this demo and are replaced with the showroom’s own details before launch.'
    },
    metrics: { sales: 84750, salesDelta: 12.8, orders: 142, ordersDelta: 8.2, aov: 597, customers: 118 },
    revenue: [58,64,61,72,69,78,74,83,86,79,88,92],
    orders: [
      { no:'#1026', total:850,  status:'shipping',  ar:'قيد الشحن',  en:'Shipping',  customer:'نورة العتيبي', city:'الرياض', date:'2026-12-15' },
      { no:'#1025', total:1290, status:'processing', ar:'قيد التجهيز', en:'Processing', customer:'فهد الشمري', city:'جدة',   date:'2026-12-15' },
      { no:'#1024', total:3499, status:'paid',      ar:'مدفوع',     en:'Paid',      customer:'سارة القحطاني', city:'الرياض', date:'2026-12-14' },
      { no:'#1023', total:2450, status:'delivered', ar:'تم التسليم', en:'Delivered', customer:'عبدالله الحربي', city:'الدمام', date:'2026-12-13' },
      { no:'#1022', total:5740, status:'delivered', ar:'تم التسليم', en:'Delivered', customer:'ريم الدوسري', city:'الرياض', date:'2026-12-12' },
      { no:'#1021', total:890,  status:'canceled',  ar:'ملغي',      en:'Canceled',  customer:'ماجد العنزي', city:'الخبر',  date:'2026-12-11' }
    ],
    customers: [
      { name:'سارة القحطاني', en:'Sara Al-Qahtani', city:'الرياض', orders:7, spent:18420, since:'2024' },
      { name:'فهد الشمري', en:'Fahd Al-Shammari', city:'جدة', orders:4, spent:9130, since:'2025' },
      { name:'نورة العتيبي', en:'Noura Al-Otaibi', city:'الرياض', orders:6, spent:12760, since:'2024' },
      { name:'عبدالله الحربي', en:'Abdullah Al-Harbi', city:'الدمام', orders:3, spent:6250, since:'2025' },
      { name:'ريم الدوسري', en:'Reem Al-Dosari', city:'الرياض', orders:5, spent:15980, since:'2023' }
    ],
    staff: [
      { name:'أمير', en:'Amir', role:'admin', ar:'مدير المتجر', en2:'Store owner', active:true },
      { name:'هند', en:'Hind', role:'editor', ar:'محرر محتوى', en2:'Content editor', active:true },
      { name:'سلطان', en:'Sultan', role:'ops', ar:'عمليات وشحن', en2:'Operations', active:true },
      { name:'لمى', en:'Lama', role:'support', ar:'خدمة عملاء', en2:'Customer support', active:false }
    ],
    banners: [
      { id:'hero', ar:'مساحات تشبهك.', en:'Spaces that feel like you.' },
      { id:'announce', ar:'توصيل وتركيب مجاني داخل الرياض', en:'Free delivery and assembly inside Riyadh' }
    ]
  };
})();
