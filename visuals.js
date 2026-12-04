const teaching = {
 '0-1':{
  title:'先看懂能带图：位置、能量不是一回事',
  caption:'原创示意图。纵轴是电子能量；图中两条水平线不是晶圆上的两个实体平面。',
  diagram:'<path class="axis" d="M58 234V25l-7 12m7-12 7 12"/><text x="18" y="24">能量</text><rect x="112" y="38" width="330" height="62" rx="8" fill="#193e4d"/><rect x="112" y="173" width="330" height="54" rx="8" fill="#253c68"/><path class="mint" d="M112 101H442"/><path class="blue" d="M112 173H442"/><text x="124" y="68">导带：有允许态</text><text x="124" y="205">价带：接近填满</text><text x="376" y="94">E<tspan font-size="11" dy="3">c</tspan></text><text x="377" y="164">E<tspan font-size="11" dy="3">v</tspan></text><path class="gold" d="M475 101v72m-7-65 7-7 7 7m-14 58 7 7 7-7"/><text x="490" y="142">Eg</text><text x="128" y="142">禁带：无体材料允许态（理想示意）</text><path class="mint" d="M331 194V78l-6 9m6-9 6 9"/><circle cx="331" cy="194" r="5" fill="#f6c674"/><circle cx="331" cy="77" r="6" fill="#6ee7cd"/>',
  steps:['先找纵轴：它表示电子能量，不是从晶圆底面到顶面的距离。','价带顶 Eᵥ 是价带允许能量的上边缘；导带底 E꜀ 是导带允许能量的下边缘。两者之差才是禁带宽度。','一颗电子从价带跃迁到导带后，导带多一颗电子，价带留下一个空穴。热或光可提供跃迁能量；光吸收的强弱还会受动量等因素影响。','回到器件：带隙大小会影响光电器件能利用哪些波长；实际响应还取决于吸收厚度、复合和收集效率。'],
  example:'给 Eg=1.1 eV，判断 1300 nm 光能否在理想带间吸收模型中激发电子。① 1300 nm = 1.30 μm；② E≈1.24/1.30≈0.95 eV；③ 0.95 < 1.1，能量不足。这里只判断理想带间吸收，不排除其他机制。',
  check:'650 nm 的光，能否跨过 2.0 eV 的带隙？先不翻公式，用数量级判断。',
  answer:'E≈1240/650≈1.91 eV，低于 2.0 eV。以同一近似模型判断，不能跨过。'
 },
 '1-1':{
  title:'把通信系统画成一条能检查的链',
  caption:'原创示意图。信息从左向右；噪声在这里画成加到接收端之前的一项。',
  diagram:'<path class="mint" d="M120 104H151m-9-7 9 7-9 7M262 104h32m-9-7 9 7-9 7m112 0h28m-9-7 9 7-9 7M475 165v-28m-7 9 7-9 7 9"/><rect x="15" y="75" width="105" height="59" rx="10" fill="#244965"/><rect x="152" y="75" width="110" height="59" rx="10" fill="#244965"/><rect x="295" y="75" width="111" height="59" rx="10" fill="#2c4c70"/><rect x="435" y="75" width="103" height="59" rx="10" fill="#244965"/><text x="29" y="111">信源</text><text x="164" y="111">发送端</text><text x="316" y="111">信道</text><text x="448" y="111">接收端</text><text x="455" y="195">噪声</text><text x="21" y="45">我要传什么？</text><text x="150" y="45">用什么波形？</text><text x="428" y="45">如何判回来？</text><text x="19" y="230">计算分贝前：先写清楚分子、分母和比较对象。</text>',
  steps:['信息是你想说的话，信号是承载它的电压、光强或其他物理量。即使接收端波形不一模一样，也可能恢复原信息。','在简单模型里，把阻抗视为纯电阻 R，平均功率为 Vᵣₘₛ²/R；区分瞬时电压、有效值和平均功率。','dB 是比值。功率比取 10log₁₀；相同阻抗下，电压幅度平方才对应功率比，所以可用 20log₁₀。','在单向链路中，若各级增益都按同一种功率比定义，可以把每级 dB 相加；不能直接把瓦数当 dB 相加。'],
  example:'同为 50 Ω，输入有效值 1 V、输出 2 V。输入功率 1²/50=0.02 W；输出 2²/50=0.08 W；功率比 4，10log₁₀4≈6.02 dB。也可用 20log₁₀2 得同一结果。',
  check:'输出 2 V、负载 100 Ω；输入 1 V、负载 50 Ω。实际功率增益是多少？为什么不能直接用电压比？',
  answer:'输出 4/100=0.04 W、输入 1/50=0.02 W，功率比 2，约 3.01 dB。阻抗不同，20log₁₀(2) 算出的不是功率增益。'
 },
 '2-1':{
  title:'先标源极，再判断 NMOS 的工作区',
  caption:'原创示意图。左边是简化端口图；右边是固定 VGS 且 VGS>VTH 时的一条理想输出特性，忽略沟道长度调制。',
  diagram:'<path class="axis" d="M89 64h65m0 0v46m0 0h24v-40h31m-55 40v61m0 0h55"/><path class="gold" d="M93 116h38m0-31v65"/><path class="mint" d="M162 84v72"/><text x="53" y="121">G</text><text x="219" y="76">D</text><text x="219" y="179">S</text><path class="axis" d="M285 28V201H529m-244-173-6 11m6-11 6 11m238 162-11-6m11 6-11 6"/><text x="267" y="25">ID</text><text x="503" y="226">VDS</text><path class="mint" d="M285 201Q336 93 406 89H522"/><path class="muted-line" d="M406 89V200"/><text x="300" y="168">三极管区</text><text x="439" y="70">饱和区</text><text x="383" y="222">VOV</text>',
  steps:['VGS=VG−VS，VDS=VD−VS。源极不一定是地；先减源极电压再判断。','对简化的长沟道增强型 NMOS，VGS 不到阈值时近似截止。过驱动 VOV=VGS−VTH 为正，表示沟道已形成。','沟道已经形成后，先比较 VDS 与 VOV：0≤VDS<VOV 属三极管区；VDS≥VOV 属饱和区。把饱和记成“漏端继续加压，理想电流涨得很少”，不是“导通最彻底”。','小信号公式要建立在工作区和偏置已验证的基础上。短沟道、体效应或反向端电压题要看题目给定的模型。'],
  example:'VG=1.1 V、VS=0.2 V、VD=0.5 V、VTH=0.45 V。① VGS=0.9 V，已开启；② VOV=0.45 V；③ VDS=0.3 V < 0.45 V，判为三极管区。',
  check:'上题只把 VD 升到 0.8 V，工作区是否变化？',
  answer:'VDS=0.8−0.2=0.6 V≥0.45 V，进入饱和区。VGS 和 VOV 不变。'
 },
 '0-6':{
  title:'PN 结图：耗尽层内谁在动、谁没动？',
  caption:'原创示意图。P 在左、N 在右。内建电场由带正电的施主离子一侧指向带负电的受主离子一侧。',
  diagram:'<rect x="35" y="52" width="234" height="136" fill="#294264"/><rect x="269" y="52" width="244" height="136" fill="#244b57"/><rect x="201" y="52" width="140" height="136" fill="#2b3655"/><path class="muted-line" d="M269 52v136"/><text x="88" y="85">P 区</text><text x="430" y="85">N 区</text><text x="213" y="120">− − −</text><text x="277" y="120">＋＋＋</text><path class="gold" d="M325 155H215l14-8m-14 8 14 8"/><text x="235" y="150">内建电场</text><text x="243" y="217">耗尽区</text>',
  steps:['连接之前，P 侧多数载流子为空穴，N 侧多数载流子为电子。相接后多数载流子从浓的一侧向另一侧扩散。','扩散与复合后，P 一侧留下带负电的受主离子，N 一侧留下带正电的施主离子。它们是固定电荷，不是继续漂移的自由载流子。','电场方向是从 N 侧指向 P 侧。它造成的漂移与继续扩散趋势相反。热平衡时净电流为零，但并非载流子都静止。'],
  example:'P 接正、N 接负。外加电场朝 N 一侧，和内建电场相反；因此势垒降低，较容易有正向电流。',
  check:'画反偏时的外场方向，并判断耗尽层变宽还是变窄。',
  answer:'P 接负、N 接正，外场从 N 到 P，与内建场同向。耗尽层通常变宽。'
 },
 '1-6':{
  title:'采样只取时刻，量化才改数值',
  caption:'原创示意图。蓝线是连续波形，绿点是选定时刻的样本。图未画量化误差。',
  diagram:'<path class="axis" d="M48 30V207H526m-8-6 8 6-8 6"/><text x="18" y="33">幅度</text><text x="510" y="230">时间</text><path class="blue" d="M48 152Q153 28 308 91T523 158"/><path class="muted-line" d="M100 103v104m83-135v135m83-128v128m83-94v94m83-62v62M510 155v52"/><g fill="#6ee7cd"><circle cx="100" cy="103" r="5"/><circle cx="183" cy="72" r="5"/><circle cx="266" cy="79" r="5"/><circle cx="349" cy="113" r="5"/><circle cx="432" cy="145" r="5"/><circle cx="510" cy="155" r="5"/></g><text x="120" y="183">时刻离散 ≠ 幅度已经离散</text>',
  steps:['采样把时间变成一系列时刻。理想采样点的幅度仍可以是任意实数。','量化把连续幅度压到可选等级。相同满量程下，增加位数能缩小均匀量化步长，但会增加码率。','编码为每个量化等级指定比特串。计算 PCM 码率时先确认是否有多路信号、帧头或纠错开销。'],
  example:'单路低通语音 B=3.4 kHz，取 fs=8 kSa/s，每点 8 bit，则原始码率为 64 kb/s。8 kSa/s 大于 6.8 kSa/s，给实际抗混叠滤波留余量。',
  check:'两路同样的 8 kSa/s、每样本 8 位，交织后不加任何开销，码率多少？',
  answer:'两路相加，128 kb/s。不是把采样率和位数分别都乘二。'
 },
 '2-4':{
  title:'共源级：栅端抬高，输出为什么反而下降？',
  caption:'原创示意图。省略偏置细节，电阻负载接电源，输出从漏端取出。',
  diagram:'<path class="axis" d="M275 49v27l-10 7 20 8-20 8 20 8-20 8 10 7v28m0 24v19m-18 0h36m-27 7h18m-12 7h7"/><path class="mint" d="M273 136h118m-118 16v21"/><path class="gold" d="M100 159h142m0-23v48"/><circle cx="275" cy="135" r="5" fill="#6ee7cd"/><text x="244" y="36">VDD</text><text x="295" y="104">RD</text><text x="106" y="146">vin ↑</text><text x="401" y="141">vout ↓</text><text x="293" y="176">ID ↑</text><text x="74" y="230">Vout = VDD − ID RD</text>',
  steps:['在静态偏置小幅变化时，输入向上使 VGS 增大，漏电流上升。前提是晶体管仍在题目假设的工作区。','流过 RD 的电流增大，它从 VDD 到漏端的压降增大。所以漏端输出下降，得出反相。','画小信号图，VDD 是交流地，RD 与 ro 都从漏端连到交流地；所以它们并联。先用 gm 将电压变成电流，再乘等效负载。'],
  example:'gm=2 mS、RD=10 kΩ、ro=10 kΩ。负载等效 5 kΩ，Av≈−2 mS×5 kΩ=−10 V/V。输入上升 5 mV，小信号输出约下降 50 mV。',
  check:'固定 gm、RD，把 ro 降低，增益绝对值会怎样？',
  answer:'减小。并联等效电阻下降，gm 不变时 |Av| 下降。'
 }
};
function deepMarkup(subject,day){
 const e=teaching[subject+'-'+day]; if(!e)return '';
 return '<section class="lecture"><h3>'+esc(e.title)+'</h3><figure class="diagram"><svg viewBox="0 0 560 245" role="img" aria-label="'+esc(e.title)+'">'+e.diagram+'</svg><figcaption>'+esc(e.caption)+'</figcaption></figure><section class="lecture-step"><h3>顺着图一步步读</h3><ol>'+e.steps.map(a=>'<li>'+esc(a)+'</li>').join('')+'</ol></section><section class="lecture-step"><h3>我示范解一道题</h3><p>'+esc(e.example)+'</p></section><details><summary>换个条件，你来试一题</summary><p>'+esc(e.check)+'</p><details><summary>看讲解</summary><p>'+esc(e.answer)+'</p></details></details></section>';
}
