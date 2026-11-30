const E=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const H=(b,s=200,h={})=>new Response(b,{status:s,headers:{'content-type':'text/html;charset=utf-8',...h}});
const N={vi:{products:'Sản phẩm',industries:'Ứng dụng',services:'Dịch vụ',about:'Chúng tôi',news:'Tin tức',intro:'Giới thiệu',contact:'Liên hệ',lang:'English',more:'XEM THÊM ›'},en:{products:'Products',industries:'Industries',services:'Services',about:'About Us',news:'News',intro:'Overview',contact:'Contact',lang:'Tiếng Việt',more:'LEARN MORE ›'}};
const R={products:'product',industries:'industry',news:'news'},RV=Object.fromEntries(Object.entries(R).map(([a,b])=>[b,a]));
const L={vi:'vietnamese',en:'english'};
const SEED={product:['Mechanical Seals for Pumps|Phớt cơ khí cho bơm','Dry Gas Seals for Compressors|Phớt khí khô cho máy nén','Agitator Mechanical Seal|Phớt cơ khí cho máy khuấy','Seal Auxiliary Systems for Pumps|Hệ thống phụ trợ phớt cho bơm','Dry Gas Seal Support Systems for Compressors|Hệ thống hỗ trợ phớt khí khô cho máy nén','Dry Gas Seal and Support System for Pipeline Compressor|Phớt khí khô và hệ thống hỗ trợ cho máy nén đường ống','Split Mechanical Seal|Phớt cơ khí dạng chia đôi','Engineered Seals|Phớt thiết kế theo yêu cầu','Carbon Ring Seal|Phớt vòng carbon','Bearing Protector|Bảo vệ vòng bi','Rotary Jet Pumps|Bơm phun tia quay','SIMS|SIMS','Sealing Components|Linh kiện làm kín','Shield Tunneling Machine Seal|Phớt cho máy đào hầm','Seal Manufacturing System|Hệ thống sản xuất phớt','Materials|Vật liệu'],industry:['Oil and Gas|Dầu khí','Refinery|Lọc dầu','Petrochemicals and Chemicals|Hóa dầu và hóa chất','Power|Điện lực','Other Industries|Các ngành khác'],service:['Maintenance And Servicing|Bảo trì và sửa chữa','Training|Đào tạo','On-site Services|Dịch vụ tại chỗ','Case Studies|Trường hợp điển hình']};
const DEF={about:{vi:['Giới thiệu công ty','/img/v2_about\n\nSNS-VN là đơn vị chuyên cung cấp giải pháp làm kín cho thiết bị quay trong các ngành dầu khí, lọc hóa dầu, hóa chất và điện lực tại Việt Nam, gồm phớt cơ khí, phớt khí khô, hệ thống phụ trợ và dịch vụ kỹ thuật.'],en:['About Us','/img/v2_about\n\nSNS-VN provides high-quality industrial sealing solutions for rotating equipment in Vietnam.']},contact:{vi:['Liên hệ','Địa chỉ: ...\nĐiện thoại: ...\nEmail: ...'],en:['Contact','Address: ...\nPhone: ...\nEmail: ...']},note:{vi:['',''],en:['','']},foot:{vi:['','SNS-VN cung cấp giải pháp làm kín chất lượng cao cho các ngành công nghiệp.'],en:['','SNS-VN provides high-quality sealing solutions for industry.']}};
const SLD=[['Phớt cơ khí cho bơm','Mechanical Seals for Pumps','Phớt cơ khí là thiết bị làm kín phổ biến nhất trong thiết bị quay.','Mechanical seals are the most commonly used sealing device in rotating equipment.'],['Phớt khí khô cho máy nén','Dry Gas Seals for Compressors','Giải pháp làm kín cho máy nén tốc độ cao, áp suất cao.','Sealing solutions for high-speed, high-pressure compressors.'],['Hệ thống hỗ trợ cho máy nén','Support Systems for Compressors','Hệ thống điều khiển tuân thủ API, thiết kế theo điều kiện vận hành.','API-compliant control systems designed for your operating conditions.']];
const CTA='SNS-VN hỗ trợ tư vấn, cung cấp và bảo trì giải pháp làm kín phù hợp với yêu cầu của bạn. Hãy liên hệ để được báo giá theo thông số thiết bị.';
const ILL=(k,h)=>{const c=`hsl(${h},72%,40%)`,d=`hsl(${h},65%,20%)`,l=`hsl(${h},80%,86%)`,fr='<rect x="400" y="120" width="360" height="436" rx="20" fill="none" stroke="#fff" stroke-width="8" opacity=".7"/>',sh=`<rect x="100" y="300" width="1000" height="76" fill="${l}"/>`,G={s:sh+`<rect x="440" y="170" width="90" height="336" rx="12" fill="#fff"/><rect x="540" y="170" width="90" height="336" rx="12" fill="${l}"/><polyline points="650,200 710,250 650,300 710,350 650,400 710,450" fill="none" stroke="#fff" stroke-width="12"/>`+fr,g:sh+`<rect x="480" y="170" width="70" height="336" rx="12" fill="#fff"/><rect x="560" y="170" width="70" height="336" rx="12" fill="${l}"/><path d="M120 200h300M120 470h300M720 200h300M720 470h300" stroke="#fff" stroke-width="10" stroke-dasharray="4 20" stroke-linecap="round"/>`+fr,p:`<rect x="180" y="200" width="110" height="400" rx="14" fill="#fff"/><rect x="340" y="280" width="140" height="320" rx="14" fill="${l}"/><rect x="540" y="160" width="90" height="440" rx="14" fill="#fff"/><rect x="680" y="380" width="240" height="220" rx="14" fill="${l}"/><path d="M120 600h960M235 200V140M585 160V90" stroke="#fff" stroke-width="10"/>`,n:`<circle cx="600" cy="338" r="210" fill="none" stroke="#fff" stroke-width="10"/><ellipse cx="600" cy="338" rx="90" ry="210" fill="none" stroke="#fff" stroke-width="8"/><path d="M390 338h420M430 230h340M430 446h340" stroke="#fff" stroke-width="8"/>`};return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675"><defs><linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c}"/><stop offset="1" stop-color="${d}"/></linearGradient></defs><rect width="1200" height="675" fill="url(#a)"/>${G[k]}</svg>`};
const PD=[
'p|agitator-mechanical-seal|s|Phớt cơ khí cho máy khuấy (agitator mechanical seal) làm kín trục máy khuấy trong bồn phản ứng, bồn trộn và bồn chứa, nơi trục dài, rung lắc và thường làm việc trong chân không hoặc áp suất.|Chịu được độ lệch trục và rung động lớn;Thiết kế phớt đôi cho môi chất độc hại hoặc vô trùng;Dạng cartridge lắp đặt nhanh, dễ thay thế|Ngành hóa chất, dược phẩm, thực phẩm, sơn và polymer.',
'p|seal-auxiliary-systems-for-pumps|s|Hệ thống phụ trợ phớt cho bơm cung cấp, làm mát và duy trì chất lỏng chặn hoặc chất lỏng đệm cho phớt cơ khí, theo các sơ đồ trong API 682 như plan 52, 53 và 54.|Bình chứa, bộ làm mát, bơm tuần hoàn và đồng hồ đo lắp trọn bộ trên một khung;Giám sát áp suất, mức và nhiệt độ để cảnh báo sớm;Thiết kế theo điều kiện vận hành của bơm|Bơm trong lọc dầu, hóa dầu và các nhà máy xử lý môi chất độc hại hoặc dễ cháy.',
'p|dry-gas-seal-support-systems-for-compressors|g|Hệ thống hỗ trợ phớt khí khô cho máy nén là bảng điều khiển khí xử lý và cấp khí sạch, khô, đúng áp suất và lưu lượng cho phớt khí khô.|Lọc, điều áp, đo lưu lượng và giám sát áp suất chênh lệch;Gia nhiệt (heat tracing) khi khí dễ ngưng tụ;Thiết kế theo API, tùy biến theo điều kiện máy nén|Máy nén ly tâm trong nhà máy khí, lọc hóa dầu và trạm nén khí.',
'p|dry-gas-seal-and-support-system-for-pipeline-compressor|g|Phớt khí khô và hệ thống hỗ trợ cho máy nén đường ống được thiết kế cho các trạm nén khí thiên nhiên chạy liên tục, thường xuyên khởi động và dừng máy.|Độ tin cậy cao cho vận hành dài ngày;Giám sát từ xa, truyền tín hiệu về hệ thống DCS;Giảm rò rỉ khí ra môi trường|Trạm nén trên đường ống dẫn khí thiên nhiên và dầu.',
'p|split-mechanical-seal|s|Phớt cơ khí dạng chia đôi (split mechanical seal) được tách thành hai nửa nên có thể lắp hoặc thay mà không cần tháo bơm hay động cơ.|Rút ngắn thời gian dừng máy và chi phí bảo trì;Phù hợp thiết bị lớn khó tháo rời;Dùng để nâng cấp thay cho bao kín tết|Bơm lớn, quạt, máy khuấy trong ngành nước, giấy, điện và hóa chất.',
'p|engineered-seals|s|Phớt thiết kế theo yêu cầu (engineered seals) được phát triển riêng cho các điều kiện đặc biệt mà phớt tiêu chuẩn khó đáp ứng như tốc độ, áp suất hoặc nhiệt độ rất cao.|Thiết kế dựa trên thông số vận hành thực tế;Phân tích và chọn vật liệu phù hợp môi chất;Có thể cải tiến phớt đang gặp sự cố lặp lại|Thiết bị quay đặc thù trong dầu khí, hóa dầu và năng lượng.',
'p|carbon-ring-seal|s|Phớt vòng carbon (carbon ring seal) là phớt dạng phân đoạn bằng vật liệu carbon, làm kín trục tốc độ cao ở nhiệt độ cao với lượng rò rỉ thấp.|Chịu nhiệt và tốc độ cao;Hạn chế rò rỉ khí hoặc hơi dọc trục;Dùng làm phớt ngăn cách bảo vệ ổ trục|Tua-bin hơi, máy nén ly tâm và thiết bị quay tốc độ cao.',
'p|bearing-protector|s|Bộ bảo vệ vòng bi (bearing protector) ngăn bụi, nước và tạp chất xâm nhập vào gối đỡ, đồng thời giữ dầu bôi trơn bên trong.|Hoạt động không tiếp xúc nên ít mài mòn;Kéo dài tuổi thọ vòng bi và dầu bôi trơn;Giảm số lần dừng máy do hỏng ổ trục|Bơm, động cơ, hộp số và máy quay trong nhà máy công nghiệp.',
'p|rotary-jet-pumps|s|Bơm phun tia quay (rotary jet pump) là loại bơm có vỏ quay kết hợp ống pitot, phù hợp lưu lượng nhỏ nhưng cột áp cao.|Cột áp cao với lưu lượng nhỏ;Cấu tạo gọn, ít chi tiết chuyển động;Hoạt động ổn định ở lưu lượng thấp|Cấp nước nồi hơi và các dịch vụ cột áp cao trong hóa chất, điện lực.',
'p|sealing-components|s|Linh kiện làm kín (sealing components) gồm các chi tiết dùng để chế tạo và thay thế cho phớt như vòng mặt phớt, ống xếp, lò xo, gioăng O-ring và các chi tiết kim loại.|Gia công chính xác, mặt phớt phẳng;Nhiều vật liệu: silicon carbide, carbon, tungsten carbide;Hỗ trợ thay thế cho nhiều loại phớt phổ biến|Bảo trì và sửa chữa phớt cho nhà máy và xưởng cơ khí.',
'p|shield-tunneling-machine-seal|s|Phớt cho máy đào hầm (TBM, shield tunneling machine seal) bảo vệ ổ đỡ chính và các cụm quay khỏi bùn, bụi và nước dưới áp suất cao.|Chịu mài mòn và va đập cao;Làm việc ổn định trong môi trường bùn, đất và nước;Giảm nguy cơ dừng máy giữa tuyến|Thi công metro, hầm giao thông và đường hầm thủy lợi.',
'p|seal-manufacturing-system|s|Hệ thống sản xuất phớt (seal manufacturing system) gồm thiết bị và quy trình gia công, lắp ráp và kiểm tra chi tiết phớt với độ chính xác cao.|Gia công chính xác bằng máy CNC;Kiểm soát chất lượng từng công đoạn;Có thể mở rộng năng lực sản xuất|Xưởng chế tạo và sửa chữa phớt.',
'p|materials|s|Vật liệu làm phớt (materials) quyết định khả năng chịu mài mòn, ăn mòn và nhiệt độ của phớt, gồm silicon carbide, tungsten carbide, carbon graphite, ceramic và các loại elastomer.|Silicon carbide: cứng, chịu mài mòn và ăn mòn tốt;Carbon graphite: tự bôi trơn, chịu chạy khô ngắn hạn;Elastomer FKM, EPDM, PTFE, FFKM cho từng loại hóa chất|Chọn vật liệu theo môi chất, nhiệt độ và áp suất làm việc.',
'i|petrochemicals-and-chemicals|p|Ngành hóa dầu và hóa chất sử dụng nhiều môi chất ăn mòn, độc hại, có độ nhớt cao hoặc chứa hạt rắn, đòi hỏi phớt cơ khí có vật liệu và cấu hình phù hợp.|Phớt đôi và hệ thống chất lỏng chặn cho môi chất độc hại;Vật liệu chịu axit, kiềm và dung môi;Phớt máy khuấy cho bồn phản ứng|Nhà máy ethylene, polymer, phân bón và hóa chất cơ bản.',
'i|power|p|Trong ngành điện lực, bơm cấp nước nồi hơi, bơm tuần hoàn và máy nén phải vận hành bền bỉ ở nhiệt độ và áp suất cao.|Phớt chịu nhiệt cho bơm nước nóng;Phớt vòng carbon cho tua-bin;Giảm rủi ro dừng tổ máy ngoài kế hoạch|Nhiệt điện, điện khí và các nhà máy điện công nghiệp.',
'i|other-industries|p|Ngoài dầu khí và hóa chất, phớt làm kín còn cần cho nhiều ngành khác với yêu cầu riêng về vệ sinh, mài mòn và độ bền.|Dược phẩm, thực phẩm: yêu cầu vệ sinh, vô trùng;Khai khoáng, xi măng: môi trường mài mòn cao;Cấp thoát nước, giấy, đóng tàu và hầm ngầm|Tư vấn lựa chọn phớt theo từng ngành.'
];
const NW=[
['cach-chon-phot-co-khi-cho-bom','Cách chọn phớt cơ khí cho bơm: 5 yếu tố cần xem xét','How to Choose a Mechanical Seal for Your Pump: 5 Key Factors',`Chọn đúng phớt cơ khí cho bơm giúp giảm rò rỉ, tăng tuổi thọ thiết bị và tiết kiệm chi phí bảo trì. Trước khi đặt hàng, bạn nên xem xét năm yếu tố sau.
## 5 yếu tố cần xem xét
- Môi chất: tính ăn mòn, độc hại, độ nhớt và hàm lượng hạt rắn.
- Nhiệt độ và áp suất tại buồng phớt.
- Kích thước trục, tốc độ quay và kiểu bơm.
- Tiêu chuẩn áp dụng như API 682 và yêu cầu về phát thải.
- Điều kiện lắp đặt và khả năng bảo trì.
## Lời khuyên
Hãy cung cấp bản vẽ hoặc thông số bơm đầy đủ cho nhà cung cấp để được tư vấn cấu hình phớt, vật liệu và sơ đồ phụ trợ phù hợp. Liên hệ SNS-VN để được hỗ trợ.`],
['phot-khi-kho-la-gi','Phớt khí khô là gì? Khi nào nên dùng cho máy nén','What Is a Dry Gas Seal and When Should You Use One?',`Phớt khí khô là phớt không tiếp xúc, dùng màng khí cực mỏng giữa hai mặt phớt để làm kín trục máy nén. Do không mài mòn khi vận hành, phớt có ma sát thấp và tuổi thọ dài.
## Khi nào nên dùng phớt khí khô
- Máy nén khí hydrocarbon, hydro, CO2 hoặc khí tổng hợp.
- Khi cần giảm rò rỉ và phát thải.
- Khi muốn bỏ hệ thống dầu làm kín phức tạp.
## Điều kiện để phớt hoạt động tốt
Khí cấp phải sạch, khô và có áp suất cao hơn buồng phớt. Hệ thống hỗ trợ cần được thiết kế đúng theo điều kiện máy nén. Liên hệ SNS-VN để được tư vấn.`],
['bao-tri-phot-co-khi','Bảo trì phớt cơ khí: dấu hiệu cảnh báo và cách kéo dài tuổi thọ','Mechanical Seal Maintenance: Warning Signs and Tips to Extend Seal Life',`Phần lớn sự cố phớt cơ khí đến từ vận hành và lắp đặt chứ không phải lỗi sản xuất. Phát hiện sớm dấu hiệu bất thường giúp tránh hỏng hóc và dừng máy ngoài kế hoạch.
## Dấu hiệu cảnh báo
- Rò rỉ tăng dần hoặc có vệt ẩm quanh phớt.
- Tiếng kêu, rung động hoặc nhiệt độ tăng bất thường.
- Cặn bám hoặc mài mòn tại mặt phớt.
## Cách kéo dài tuổi thọ phớt
- Không để bơm chạy khô.
- Căn chỉnh trục và kiểm tra rung định kỳ.
- Lắp đặt đúng quy trình, dùng phớt cartridge khi có thể.
- Duy trì hệ thống xả và làm mát phớt hoạt động tốt.`]
];
const ABOUT=`/img/v2_about

SNS-VN là đơn vị chuyên cung cấp giải pháp làm kín cho thiết bị quay trong các ngành dầu khí, lọc hóa dầu, hóa chất và điện lực tại Việt Nam, gồm phớt cơ khí, phớt khí khô, hệ thống phụ trợ và dịch vụ kỹ thuật.
## Về thương hiệu Sinoseal
Theo thông tin công bố của Sinoseal Holding, đây là doanh nghiệp niêm yết (mã cổ phiếu 300470) có trụ sở tại Thành Đô, Tứ Xuyên, Trung Quốc, với hơn 40 năm nghiên cứu và phát triển trong lĩnh vực làm kín chất lỏng. Danh mục sản phẩm gồm phớt khí khô, phớt cơ khí tốc độ cao và áp suất cao, phớt ống xếp kim loại, phớt chia đôi, hệ thống phụ trợ theo API 682 cùng vật liệu và linh kiện làm kín.
## Dịch vụ của chúng tôi
- Tư vấn lựa chọn phớt theo thông số thiết bị.
- Cung cấp phớt, hệ thống phụ trợ và linh kiện.
- Bảo trì, đào tạo và hỗ trợ kỹ thuật tại chỗ.
## Cam kết
Chúng tôi lấy độ tin cậy của thiết bị và sự an toàn của khách hàng làm trọng tâm. Hãy liên hệ SNS-VN để được tư vấn và báo giá.`;
const SIMS=`Hệ thống giám sát thông minh phớt (SIMS, Seal Intelligent Monitoring System) là nhóm giải pháp thu thập và phân tích dữ liệu vận hành của phớt cơ khí để cảnh báo sớm nguy cơ hỏng hóc, giúp chuyển từ bảo trì theo lịch cố định sang bảo trì theo tình trạng thực tế.
## Hệ thống giám sát phớt theo dõi những gì
Trong lĩnh vực giám sát phớt cơ khí, các thông số thường được đo gồm áp suất trước và sau phớt, nhiệt độ vòng phớt, tốc độ quay, lưu lượng và nhiệt độ chất lỏng chặn, mức rò rỉ, độ rung, cũng như tín hiệu từ mặt phớt như phát xạ âm hoặc dịch chuyển vòng phớt. Các cảm biến gửi tín hiệu về bộ thu thập dữ liệu rồi truyền lên hệ thống điều khiển hoặc phần mềm phân tích.
## Lợi ích khi dùng hệ thống giám sát
- Phát hiện sớm bất thường như mất màng chất lỏng, quá nhiệt hoặc rò rỉ tăng dần.
- Giảm dừng máy ngoài kế hoạch và chi phí sửa chữa khẩn cấp.
- Ghi lại dữ liệu để phân tích nguyên nhân hỏng phớt.
- Hỗ trợ tuân thủ yêu cầu về phát thải và an toàn.
## Ứng dụng
Hệ thống phù hợp với bơm và máy nén quan trọng trong lọc hóa dầu, hóa chất, đường ống và điện lực, nhất là thiết bị khó tiếp cận hoặc môi chất nguy hiểm.
## Tư vấn
Thông số chi tiết của từng hệ thống phụ thuộc vào cấu hình và nhà sản xuất. Hãy liên hệ SNS-VN để được tư vấn giải pháp giám sát phù hợp với thiết bị của bạn.`;
const NW2=[
['john-crane-50-nam-phot-khi-kho','g','John Crane kỷ niệm 50 năm đổi mới công nghệ phớt khí khô','John Crane Marks 50 Years of Dry Gas Seal Innovation',`Tháng 1/2026, John Crane, doanh nghiệp thuộc Smiths Group plc, thông báo kỷ niệm 50 năm kể từ bước đột phá làm thay đổi cách làm kín máy nén khí. Cột mốc này cho thấy vì sao phớt khí khô đã trở thành lựa chọn phổ biến cho máy nén ly tâm trong dầu khí và hóa dầu.
## Điều gì làm phớt khí khô khác biệt
Thay vì dùng dầu làm kín như hệ thống truyền thống, phớt khí khô dùng một màng khí cực mỏng giữa hai mặt phớt. Các rãnh xoắn trên mặt quay tạo lực nâng nên hai mặt không chạm nhau khi máy chạy.
- Ma sát thấp, ít mài mòn.
- Lượng rò rỉ nhỏ và dễ kiểm soát.
- Không cần hệ thống dầu làm kín phức tạp.
## Ý nghĩa với người dùng
Năm mươi năm phát triển cho thấy công nghệ đã chín muồi nhưng vẫn tiếp tục được cải tiến để đáp ứng yêu cầu giảm phát thải và tăng độ tin cậy. Khi nâng cấp máy nén cũ từ phớt dầu sang phớt khí khô, cần đánh giá kỹ chất lượng khí cấp, hệ thống hỗ trợ và điều kiện vận hành.
## Nguồn tham khảo
World Pipelines (22/01/2026). Bài viết do SNS-VN tổng hợp và diễn giải lại; tên thương hiệu thuộc về chủ sở hữu.`],
['john-crane-type-8628vl-duong-ong-ethane','g','Phớt Type 8628VL của John Crane cho đường ống ethane và ethylene','John Crane Type 8628VL Seal for Ethane and Ethylene Pipelines',`John Crane giới thiệu phớt cơ khí Type 8628VL dành cho các đường ống dẫn ethane và ethylene, nơi áp suất và nhiệt độ thay đổi liên tục trong quá trình vận chuyển.
## Thách thức của đường ống ethane
Lưu chất trong đường ống có thể chuyển pha giữa lỏng, hơi và trạng thái siêu tới hạn. Sự đổi pha làm màng làm kín khó ổn định và thường gây hỏng các phớt thông thường.
## Giải pháp của Type 8628VL
Theo nhà sản xuất, phớt dùng công nghệ rãnh xoắn không tiếp xúc với hai cặp mặt phớt bố trí kiểu tandem. Giám đốc công nghệ của hãng nhấn mạnh rằng, khác với phớt lai hoặc phớt tiếp xúc, thiết kế này giữ được trạng thái không tiếp xúc ngay cả khi lưu chất đổi pha nhanh. Hãng cho biết giải pháp giúp tăng độ tin cậy, hiệu quả vận hành và khả năng tuân thủ quy định môi trường.
## Bài học cho người dùng
- Với lưu chất dễ đổi pha, nên ưu tiên cấu hình không tiếp xúc.
- Cần đánh giá toàn bộ dải áp suất và nhiệt độ vận hành, không chỉ điểm thiết kế.
- Hệ thống phụ trợ và giám sát phải đi kèm phớt để bảo đảm hiệu quả.
## Nguồn tham khảo
The Machine Maker, PR Newswire. Bài viết do SNS-VN tổng hợp và diễn giải lại; tên thương hiệu thuộc về chủ sở hữu.`],
['john-crane-type-93ax-phot-ngan-cach','g','Phớt ngăn cách đồng trục Type 93AX: thế hệ mới của phớt khí khô','John Crane Type 93AX Coaxial Separation Seal',`Tháng 6/2025, John Crane công bố phớt ngăn cách đồng trục Type 93AX, giải pháp làm kín khí khô thế hệ mới nhằm giảm phát thải, tăng độ tin cậy và hạ chi phí vận hành.
## Phớt ngăn cách dùng để làm gì
Trong hệ thống phớt khí khô, phớt ngăn cách nằm giữa phớt khí và ổ trục. Nhiệm vụ của nó là ngăn khí công nghệ rò sang khoang ổ trục và ngăn dầu bôi trơn lẫn vào phớt khí.
## Điểm đáng chú ý của Type 93AX
Theo hãng, thiết kế an toàn sự cố cho phép phớt vẫn hoạt động ngay cả khi xảy ra nhiều sự cố. Phớt tương thích với dòng phớt khí khô của John Crane và được hỗ trợ bởi mạng lưới hơn 200 cơ sở sản xuất, bán hàng và dịch vụ cùng 13 trung tâm dịch vụ turbo tại hơn 50 quốc gia.
## Điều người dùng nên cân nhắc
- Đánh giá yêu cầu an toàn: khí độc hại hay dễ cháy cần cấu hình ngăn cách đáng tin cậy.
- Kiểm tra tính tương thích khi thay thế phớt cũ.
- Bảo đảm khí ngăn cách sạch và đúng áp suất.
## Nguồn tham khảo
T&D India (17/06/2025), PR Newswire. Bài viết do SNS-VN tổng hợp và diễn giải lại; tên thương hiệu thuộc về chủ sở hữu.`],
['aesseal-bai-hoc-thay-phot-giam-chi-phi','s','Bài học từ các dự án thay phớt: chọn đúng cấu hình để giảm chi phí','Lessons from Seal Upgrades: Choosing the Right Design to Cut Costs',`AESSEAL công bố nhiều trường hợp nâng cấp phớt cho thấy việc chọn đúng cấu hình có thể giảm đáng kể chi phí bảo trì. Đây là số liệu do nhà sản xuất công bố, kết quả thực tế sẽ khác nhau tùy điều kiện từng nhà máy.
## Một số trường hợp được công bố
- Một công ty hóa dầu loại bỏ sự cố phớt và tiết kiệm hơn 14.000 bảng Anh cho mỗi bơm sau khi dùng phớt đơn CAPI A.
- Nhà máy đường Tongaat Hulett dùng phớt cartridge Convertor II và vận hành liên tục 17 năm không phải thay.
- Nhà máy polyethylene dùng phớt MagTecta cho quạt thổi, tăng độ tin cậy gấp bốn lần và tiết kiệm 144.000 euro chi phí bảo trì trong hơn 30 tháng.
- Một nhà máy lọc dầu ở Canada dùng phớt đẩy API đơn và vận hành ổn định 38 tháng, tiết kiệm hơn 300.000 đô la Canada.
## Rút ra điều gì
Phần lớn khoản tiết kiệm đến từ việc tìm đúng nguyên nhân hỏng, chọn đúng loại phớt cho môi chất và điều kiện vận hành, rồi lắp đặt đúng quy trình. Phớt cartridge giúp giảm sai sót khi lắp, còn chọn cấu hình đơn giản hơn khi điều kiện cho phép giúp giảm chi phí và hệ thống phụ trợ.
## Nguồn tham khảo
Mục tin tức của AESSEAL. Bài viết do SNS-VN tổng hợp và diễn giải lại; tên thương hiệu thuộc về chủ sở hữu.`],
['aes-engineering-mua-lai-pss-seal','s','AES Engineering mua lại PSS Seal, mở rộng sang phớt cho tàu thủy','AES Engineering Acquires PSS Seal, Expanding into Marine Sealing',`Ngày 8/10/2024, tập đoàn AES Engineering, chủ sở hữu thương hiệu AESSEAL, hoàn tất việc mua lại PSS Seal LLC, đơn vị có trụ sở tại bang Washington, Mỹ, nổi tiếng về phớt cho hệ thống đẩy của tàu thuyền.
## Ý nghĩa của thương vụ
Khách hàng của PSS Seal được tiếp cận danh mục sản phẩm và dịch vụ rộng hơn của AESSEAL cùng các công ty khác trong tập đoàn. Ngược lại, mạng lưới dịch vụ toàn cầu của AESSEAL hỗ trợ cho cơ sở khách hàng của PSS Seal. Thương vụ cho thấy xu hướng hợp nhất trong ngành làm kín, các hãng mở rộng sang các thị trường chuyên biệt như hàng hải.
## Cam kết môi trường
Tập đoàn AES Engineering cho biết sẽ đầu tư 29 triệu bảng Anh cho các dự án môi trường trong giai đoạn từ 1/1/2021 đến 1/4/2029, cho thấy tính bền vững đang trở thành tiêu chí cạnh tranh quan trọng.
## Điều người dùng có thể rút ra
- Nhà cung cấp lớn thường có mạng lưới dịch vụ rộng, thuận lợi cho bảo trì dài hạn.
- Nên xem xét cả khả năng hỗ trợ kỹ thuật tại địa phương khi chọn nhà cung cấp phớt.
## Nguồn tham khảo
AESSEAL, CB Insights. Bài viết do SNS-VN tổng hợp và diễn giải lại; tên thương hiệu thuộc về chủ sở hữu.`],
['eagleburgmann-mo-rong-san-xuat-va-phan-phoi','p','EagleBurgmann mở rộng sản xuất tại Brazil và hợp tác phân phối tại Mỹ','EagleBurgmann Expands Production in Brazil and Distribution in the US',`EagleBurgmann, thuộc tập đoàn Freudenberg, là một trong những nhà cung cấp giải pháp làm kín công nghiệp lớn trên thế giới, với danh mục gồm phớt cơ khí, hệ thống cấp chất lỏng, khớp nối từ, phớt vòng carbon nổi và khe co giãn.
## Nhà máy mới tại Brazil
Năm 2022, hãng khánh thành cơ sở sản xuất Valinhos tại Brazil với diện tích sàn 3.500 mét vuông để đáp ứng nhu cầu tăng đối với phớt cơ khí, khe co giãn vải và hệ thống cấp chất lỏng. Cơ sở này đóng góp vào mục tiêu trung hòa khí hậu của Freudenberg vào năm 2045 thông qua sản xuất tiết kiệm năng lượng và tự tạo năng lượng xanh.
## Hợp tác phân phối tại Mỹ
Tháng 9/2023, Odessa Pumps, một công ty thuộc DNOW, ký thỏa thuận hợp tác độc quyền với EagleBurgmann để cung cấp phớt cơ khí và hệ thống cấp chất lỏng tại Texas, New Mexico và một số khu vực lân cận, gồm công nghệ DiamondFace và phớt cartridge Cartex.
## Phớt cho ngành nước
Hãng cũng giới thiệu dòng phớt ống xếp đàn hồi eMG thay thế dòng MG cho các bơm của Grundfos, đồng thời nhấn mạnh phớt dùng cho nước uống có các chứng nhận như UBA và WRAS.
## Nguồn tham khảo
Website EagleBurgmann, DNOW. Bài viết do SNS-VN tổng hợp và diễn giải lại; tên thương hiệu thuộc về chủ sở hữu.`]
];
const NW3=[
['flowserve-gaspac-ze-khong-phat-thai-khi-dung-may','g','Flowserve Gaspac ZE: phớt khí khô không phát thải khi máy dừng','Flowserve Gaspac ZE: A Dry Gas Seal with Zero Emissions at Standstill',`Flowserve giới thiệu Gaspac ZE, dòng phớt khí khô tích hợp công nghệ cách ly khi máy đứng yên, nhằm loại bỏ rò rỉ tĩnh và không cần xả khí (blowdown) ở máy nén vận hành gián đoạn.
## Vấn đề cần giải quyết
Ở máy nén đường ống chạy không liên tục, khí trong buồng phớt thường phải xả ra mỗi lần dừng máy, và vẫn có rò rỉ nhỏ khi máy đứng yên. Nhiều quốc gia đặt mục tiêu giảm phát thải methane đến năm 2030, nên các nhà vận hành cần giải pháp mới.
## Cách Gaspac ZE hoạt động
Theo hãng, một hệ thống kích hoạt bằng nitơ sẽ ép phớt cách ly khi máy dừng để chặn rò rỉ, và tự ngắt khi máy chạy. Hãng cho biết giải pháp đạt phát thải bằng không ở trạng thái đứng yên, bỏ nhu cầu xả khí, tiết kiệm khoảng 100.000 mét khối khí chuẩn mỗi năm cho mỗi máy nén và giảm tổng phát thải tới 80%.
## Thông số do hãng công bố
- Áp suất làm kín đến 120 bar, áp suất kích hoạt đến 140 bar.
- Nhiệt độ làm việc từ -40 đến 180 độ C.
- Đường kính trục khoảng 100 đến 205 mm.
## Nhận định
Hãng dẫn lại trường hợp một nhà vận hành đường ống khí ở châu Âu (OGE) giảm hơn 80% phát thải methane. Đây là số liệu do nhà sản xuất công bố, hiệu quả thực tế phụ thuộc chế độ vận hành của từng trạm nén.
## Nguồn tham khảo
Trang sản phẩm Flowserve và tài liệu giới thiệu của hãng. Bài viết do SNS-VN tổng hợp và diễn giải lại; tên thương hiệu thuộc về chủ sở hữu.`],
['flowserve-aquapac-ampliflow-t-boost','g','Aquapac và Ampliflow T-Boost: giải pháp làm kín cho nén hydro và khí làm kín','Flowserve Aquapac and Ampliflow T-Boost for Hydrogen and Seal Gas Supply',`Flowserve công bố hai giải pháp mới cho máy nén: phớt Aquapac bôi trơn bằng nước cho máy nén trục vít không dầu phục vụ hydro xanh, và bộ tăng áp khí làm kín Ampliflow T-Boost cho phớt khí khô. Thông tin dưới đây dựa trên nội dung hãng đăng công khai.
## Aquapac: làm kín cho nén hydro sạch
Theo hãng, đây là phớt cơ khí bôi trơn bằng nước đầu tiên dành cho máy nén trục vít không dầu. Giải pháp dùng nước siêu tinh khiết thay cho dầu hoặc khí chặn, nhờ đó giữ được độ tinh khiết của hydro và hướng tới nén hydro không phát thải.
## Ampliflow T-Boost: bảo đảm nguồn khí làm kín
Phớt khí khô cần khí cấp ổn định, đặc biệt khi chênh lệch áp suất thấp lúc khởi động hoặc dừng máy. T-Boost là bộ tăng áp khí làm kín, theo hãng được bịt kín hoàn toàn để không rò khí, có vỏ bọc triệt dòng điện xoáy và giảm tải nhiệt nên không cần làm mát thêm.
## Ý nghĩa với người dùng
- Hydro đòi hỏi độ tinh khiết cao và rò rỉ cực thấp.
- Khí làm kín đáng tin cậy là điều kiện để phớt khí khô hoạt động tốt.
- Xu hướng chung của ngành là loại bỏ dầu và khí thải khỏi hệ thống làm kín.
## Nguồn tham khảo
Nội dung công bố của Flowserve trên mạng xã hội. Bài viết do SNS-VN tổng hợp và diễn giải lại; tên thương hiệu thuộc về chủ sở hữu.`],
['phot-khi-kho-giam-phat-thai-methane','g','Phớt khí khô giúp giảm phát thải methane ra sao: số liệu từ EPA','How Dry Gas Seals Cut Methane Emissions: Data from the US EPA',`Phần lớn khí methane thất thoát từ máy nén ly tâm đến từ hệ thống phớt dầu. Chương trình Natural Gas STAR của Cơ quan Bảo vệ Môi trường Mỹ (EPA) đã tổng hợp nhiều trường hợp thay phớt dầu bằng phớt khí khô.
## Vì sao phớt dầu thải nhiều khí
Dầu làm kín hòa tan một phần khí công nghệ. Khi dầu được khử khí, methane bị xả ra môi trường. Phớt khí khô không dùng dầu nên không có đường thất thoát này.
## Số liệu đáng chú ý
- Một đối tác của chương trình ghi nhận phớt dầu thất thoát khoảng 75 Mcf khí mỗi ngày, trong khi phớt khí khô chỉ khoảng 2 Mcf mỗi ngày (Mcf là nghìn feet khối).
- Tài liệu của Flowserve nêu rằng phớt dầu có thể xả nhiều hơn phớt khí khô từ 20 đến 100 lần.
## Lợi ích ngoài giảm phát thải
Phớt khí khô không cần dầu bù, giảm bảo trì hệ thống dầu và tiết kiệm lượng khí có thể bán được. Tuy nhiên, khi chuyển đổi cần tính chi phí thay phớt, hệ thống cấp khí và điều kiện của máy nén hiện có.
## Nguồn tham khảo
EPA Natural Gas STAR, tài liệu trình bày của Flowserve. Bài viết do SNS-VN tổng hợp và diễn giải lại; tên thương hiệu thuộc về chủ sở hữu.`],
['api-682-lich-su-va-phien-ban-4','s','API 682 là gì? Lịch sử và những điểm chính của bản thứ tư','What Is API 682? History and Key Points of the Fourth Edition',`API 682, đồng thời là ISO 21049, là tiêu chuẩn tham chiếu cho phớt cơ khí và hệ thống cấp chất lỏng của bơm trong dầu khí, hóa dầu và hóa chất. Hiểu tiêu chuẩn này giúp việc chọn phớt và viết yêu cầu kỹ thuật chính xác hơn.
## Lịch sử ngắn gọn
Ban đầu, thông tin về phớt nằm trong tiêu chuẩn bơm API 610. Trong thập niên 1990, API 682 tách thành tiêu chuẩn riêng, chi tiết hơn. Bản thứ ba (2004) được thống nhất với ISO 21049. Bản thứ tư mất gần sáu năm soạn thảo và dài khoảng 260 trang, so với khoảng 200 trang của bản trước.
## Điểm chính của bản thứ tư
- Hệ thống mã sản phẩm được sửa đổi, vẫn giữ ba thông số Category, Arrangement, Type và bổ sung thông tin vật liệu, đường kính trục.
- Hai loại silicon carbide (liên kết phản ứng và thiêu kết) đều được dùng làm vật liệu mặt phớt mặc định.
- Lần đầu có sơ đồ theo mã rủi ro và nguy hiểm để chọn cấu hình phớt.
- Có quy định khoảng thời gian bổ sung chất lỏng tối thiểu 28 ngày.
- Nút đỏ ở các cổng kết nối giúp nhận biết phớt theo bản thứ tư.
## Ba cấu hình cơ bản
Arrangement 1 là phớt đơn, Arrangement 2 là phớt đôi không tăng áp, Arrangement 3 là phớt đôi tăng áp.
## Lưu ý
Hãy kiểm tra phiên bản mới nhất trực tiếp trên trang của API trước khi lập yêu cầu kỹ thuật.
## Nguồn tham khảo
Pumps and Systems, EagleBurgmann, World Oil. Bài viết do SNS-VN tổng hợp và diễn giải lại.`],
['ranh-mat-phot-khi-kho-t-groove-apg','g','Hình dạng mặt phớt quyết định hiệu suất: rãnh T-Groove, APG và mặt gợn sóng','Face Geometry Matters: T-Groove, APG and Wavy-Face Seal Technologies',`Với phớt không tiếp xúc, hình dạng bề mặt làm kín quyết định khả năng tạo màng khí hoặc màng chất lỏng ổn định. Bài viết tổng hợp một số công nghệ bề mặt do Flowserve công bố.
## Rãnh trên mặt phớt khí khô
Phớt khí khô Gaspac dùng một trong hai mẫu rãnh: T-Groove hai chiều hoặc Advanced Pattern Groove (APG). Theo hãng, cả hai tạo màng khí có độ cứng và khả năng giảm chấn cao, giữ màng khí ổn định ở tốc độ chậm lẫn tốc độ cao đến 250 mét mỗi giây.
## Mặt gợn sóng cho phớt bơm
Phớt QBQ LZ dùng công nghệ Precision Face Topography, mặt phớt gợn sóng được cấp bằng sáng chế, nhằm giảm mạnh rò rỉ khuếch tán trong dịch vụ hydrocarbon nhẹ.
## Phớt rào chắn khí
Phớt GX-200 dùng mẫu rãnh APG kết hợp ống xếp kim loại, tạo lực nâng thủy tĩnh và thủy động để mặt phớt không tiếp xúc. Hãng cho biết phớt đạt phát thải sản phẩm bằng không, kể cả khi chạy khô, và lắp được vào buồng phớt tiêu chuẩn mà không cần sửa bơm.
## Điều cần nhớ
- Hình dạng mặt phớt ảnh hưởng trực tiếp đến phát thải và tuổi thọ.
- Mỗi mẫu rãnh phù hợp với dải tốc độ, áp suất và môi chất khác nhau.
- Cần xác nhận thông số thực tế với nhà cung cấp.
## Nguồn tham khảo
Tài liệu sản phẩm của Flowserve, AIChE. Bài viết do SNS-VN tổng hợp và diễn giải lại; tên thương hiệu thuộc về chủ sở hữu.`],
['cac-hang-phot-co-khi-lon-quy-mo-mang-luoi','p','Các hãng phớt cơ khí lớn: quy mô và mạng lưới dịch vụ toàn cầu','Leading Mechanical Seal Makers: Scale and Global Service Networks',`Thị trường phớt cơ khí toàn cầu có một số nhà cung cấp lớn với mạng lưới sản xuất và dịch vụ rộng. Biết quy mô của họ giúp người dùng đánh giá khả năng hỗ trợ kỹ thuật tại địa phương.
## Thông tin do các hãng công bố
- John Crane: mạng lưới hơn 200 cơ sở gồm sản xuất, bán hàng và dịch vụ, cùng 13 trung tâm dịch vụ turbo tại hơn 50 quốc gia.
- EagleBurgmann (tập đoàn Freudenberg): khoảng 250 địa điểm và 90 trung tâm dịch vụ trên thế giới.
- AESSEAL: thành lập năm 1979, theo tài liệu giới thiệu có hơn 1.750 nhân viên và phục vụ khách hàng tại 230 địa điểm ở 104 quốc gia.
- Flowserve: báo cáo năm 2023 nêu 35 cơ sở sản xuất, 131 trung tâm đáp ứng nhanh và khoảng 193 mẫu phớt cơ khí cùng hệ thống phớt.
## Cách đánh giá nhà cung cấp phớt
- Khả năng hỗ trợ kỹ thuật và dịch vụ tại khu vực của bạn.
- Mức độ sẵn có của phụ tùng và thời gian giao hàng.
- Tuân thủ các tiêu chuẩn như API 682 và khả năng thử nghiệm.
- Kinh nghiệm với môi chất và ngành của bạn.
## Nguồn tham khảo
Website và tài liệu giới thiệu của các hãng, báo cáo thường niên Flowserve 2023, PR Newswire. Số liệu có thể thay đổi theo thời gian. Bài viết do SNS-VN tổng hợp; tên thương hiệu thuộc về chủ sở hữu.`]
];
const NW4=[
['quy-dinh-methane-epa-phot-khi-kho-10-scfm','g','Quy định methane của EPA Mỹ và phớt khí khô: giới hạn 10 scfm mỗi phớt','US EPA Methane Rules and Dry Gas Seals: A 10 scfm Limit per Seal',`Cơ quan Bảo vệ Môi trường Mỹ (EPA) từng coi máy nén ly tâm dùng phớt khí khô là nguồn phát thải thấp và không đưa vào diện kiểm soát. Quy định cuối cùng ban hành năm 2023 (NSPS OOOOb) đã thay đổi điều đó.
## Điểm mới trong quy định
EPA thừa nhận một số máy nén dùng phớt khí khô phát thải nhiều hơn người ta từng nghĩ. Quy định đặt giới hạn lưu lượng khí rò tối đa 10 scfm (feet khối chuẩn mỗi phút) cho mỗi phớt khí khô, đồng thời yêu cầu giám sát và sửa chữa để giữ lưu lượng dưới mức này. Với máy nén dùng phớt dầu, quy định yêu cầu giảm 95% phát thải methane và VOC từ hệ thống khử khí dầu, hoặc áp dụng các giới hạn tương ứng.
## Mốc thời gian đã thay đổi
Ngày 31/7/2025, EPA ban hành quy định tạm thời gia hạn nhiều mốc tuân thủ, nhiều mốc được dời đến 22/1/2027, và hoàn tất quy định này vào tháng 12/2025. EPA cũng đang xem xét lại toàn diện OOOOb và OOOOc, nên yêu cầu có thể tiếp tục thay đổi.
## Ý nghĩa với người vận hành
- Phớt khí khô vẫn là lựa chọn phát thải thấp nhưng cần đo và theo dõi lưu lượng rò rỉ.
- Vận hành và bảo trì phớt tốt là điều kiện để đạt giới hạn.
- Xu hướng siết chặt phát thải methane đáng được các nhà vận hành tại nhiều nước theo dõi.
Đây là quy định của Mỹ, không áp dụng trực tiếp tại Việt Nam, và hiệu lực có thể đã thay đổi sau thời điểm bài viết.
## Nguồn tham khảo
EPA (bảng tóm tắt yêu cầu 12/2023, thông cáo 12/2025), Federal Register (3/12/2025), Compressortech2. Bài viết do SNS-VN tổng hợp và diễn giải lại.`],
['phot-phu-kim-cuong-loi-ich-va-luu-y','s','Mặt phớt phủ kim cương: lợi ích và những lưu ý khi lựa chọn','Diamond-Coated Seal Faces: Benefits and Points to Consider',`Mặt phớt phủ kim cương là công nghệ đưa lớp phủ kim cương lên bề mặt silicon carbide để tăng độ cứng và giảm ma sát. EagleBurgmann thương mại hóa công nghệ này với tên DiamondFace, còn Advanced Diamond Technologies từng giới thiệu các bề mặt kim cương tối ưu cho điều kiện chạy khô.
## Vì sao được quan tâm
Chạy khô và môi chất chứa hạt rắn là hai nguyên nhân phổ biến làm hỏng phớt. Kim cương có độ cứng rất cao và ma sát thấp, nên về nguyên lý giúp mặt phớt chịu mài mòn tốt hơn và giảm sinh nhiệt khi mất màng chất lỏng.
## Lưu ý từ giới chuyên môn
Tạp chí Hydrocarbon Processing từng đăng bài nhắc người mua cần thận trọng khi xem lớp phủ kim cương là lời giải cho chạy khô. Cần xem xét độ bám dính và độ dày lớp phủ, điều kiện thử nghiệm độc lập, khả năng tương thích với môi chất và chi phí so với lợi ích.
## Gợi ý khi lựa chọn
- Yêu cầu dữ liệu thử nghiệm trong điều kiện gần với vận hành thực tế.
- So sánh với silicon carbide thiêu kết và các giải pháp chống chạy khô khác.
- Xét tổng chi phí vòng đời thay vì chỉ giá mua ban đầu.
## Nguồn tham khảo
EagleBurgmann, Pumps and Systems, Hydrocarbon Processing, Compound Semiconductor. Bài viết do SNS-VN tổng hợp và diễn giải lại; tên thương hiệu thuộc về chủ sở hữu.`],
['so-do-phu-tro-api-682-piping-plan','s','Sơ đồ phụ trợ API 682 (piping plan): Plan 11, 23, 32, 52, 53, 54 dùng khi nào','API 682 Piping Plans Explained: When to Use Plan 11, 23, 32, 52, 53 and 54',`Phớt cơ khí hiếm khi hoạt động riêng lẻ. Hệ thống đường ống phụ trợ quyết định môi trường làm việc của phớt, và API 682 chuẩn hóa chúng thành các sơ đồ (piping plan) đánh số. Bài viết này tóm tắt các sơ đồ thường gặp theo tiêu chuẩn.
## Nhóm sơ đồ xả và làm mát phớt
- Plan 11: dẫn chất lỏng từ cửa xả bơm qua lỗ tiết lưu đến phớt, đơn giản và phổ biến nhất.
- Plan 23: dùng vòng bơm trong phớt tuần hoàn chất lỏng qua bộ làm mát, hợp với nước nóng và môi chất nhiệt độ cao.
- Plan 32: cấp chất lỏng sạch từ nguồn bên ngoài khi môi chất có hạt rắn hoặc dễ bay hơi.
## Nhóm sơ đồ cho phớt đôi
- Plan 52: chất lỏng đệm không tăng áp trong bình chứa, dùng cho phớt đôi không tăng áp.
- Plan 53A, 53B, 53C: chất lỏng chặn có áp, lần lượt dùng bình chứa, bình tích áp dạng màng và bình tích áp dạng piston.
- Plan 54: cấp chất lỏng chặn có áp từ hệ thống bên ngoài.
## Cách chọn sơ đồ
Cần xét độc tính, khả năng cháy nổ, nhiệt độ, hạt rắn và yêu cầu phát thải của môi chất. Môi chất càng nguy hiểm thì càng cần cấu hình kín và có áp.
## Lưu ý
Hãy đối chiếu với bản API 682 hiện hành khi lập yêu cầu kỹ thuật.
## Nguồn tham khảo
Tổng hợp từ tiêu chuẩn API 682 và tài liệu kỹ thuật phổ biến trong ngành.`],
['phan-tich-nguyen-nhan-hong-phot-co-khi','s','Phân tích nguyên nhân hỏng phớt cơ khí: cách đọc dấu vết trên mặt phớt','Root Cause Analysis of Mechanical Seal Failures: Reading the Evidence on the Faces',`Thay phớt mới mà không tìm ra nguyên nhân hỏng thường dẫn đến lần hỏng tiếp theo. Phân tích nguyên nhân gốc giúp biến sự cố thành dữ liệu để cải thiện độ tin cậy.
## Giữ nguyên hiện trường
Trước khi tháo, chụp ảnh và ghi lại tình trạng rò rỉ, nhiệt độ, rung động và thông số vận hành. Không lau sạch mặt phớt và gioăng, vì dấu vết trên đó là bằng chứng.
## Những dấu hiệu thường gặp trên mặt phớt
- Vết cháy xém hoặc nứt nhiệt: gợi ý chạy khô hoặc mất màng chất lỏng.
- Vết mài mòn không đều: có thể do lệch trục hoặc rung động.
- Rãnh mòn sâu và cặn bám: thường do hạt rắn hoặc kết tinh môi chất.
- Gioăng cứng, nứt hoặc phồng: vật liệu gioăng không phù hợp nhiệt độ hoặc hóa chất.
## Các nhóm nguyên nhân chính
Vận hành ngoài vùng thiết kế của bơm, lắp đặt sai, lựa chọn vật liệu chưa phù hợp, hệ thống phụ trợ hoạt động kém và rung động do ổ trục hoặc căn chỉnh.
## Hành động sau phân tích
- Khắc phục nguyên nhân gốc trước khi chạy lại.
- Cập nhật quy trình lắp đặt và kiểm tra.
- Cân nhắc nâng cấp cấu hình phớt nếu lặp lại sự cố.
## Nguồn tham khảo
Tổng hợp từ thực hành kỹ thuật phổ biến trong bảo trì phớt cơ khí.`],
['chon-phot-don-phot-doi-phot-khi','s','Chọn phớt đơn, phớt đôi hay phớt có khí chặn: khung quyết định theo mức nguy hiểm','Single, Dual or Gas-Barrier Seals: A Decision Framework Based on Hazard Level',`Một câu hỏi thường gặp khi chọn phớt cho bơm là nên dùng phớt đơn hay phớt đôi. Câu trả lời phụ thuộc chủ yếu vào mức độ nguy hiểm của môi chất và yêu cầu về phát thải.
## Phớt đơn (Arrangement 1)
Phù hợp với chất lỏng không độc hại, không dễ cháy, rò rỉ nhỏ có thể chấp nhận được. Chi phí thấp, hệ thống đơn giản.
## Phớt đôi không tăng áp (Arrangement 2)
Có hai phớt với chất lỏng đệm ở giữa không tăng áp. Phớt ngoài làm nhiệm vụ dự phòng, thích hợp khi cần thêm một lớp an toàn nhưng vẫn chấp nhận một lượng nhỏ môi chất lọt vào chất lỏng đệm.
## Phớt đôi tăng áp (Arrangement 3)
Chất lỏng chặn có áp cao hơn môi chất nên môi chất không lọt ra ngoài. Đây là lựa chọn cho môi chất độc hại, dễ cháy hoặc yêu cầu phát thải cực thấp, nhưng cần hệ thống phụ trợ như bình chứa và bộ làm mát.
## Khí chặn (gas barrier)
Một số phớt dùng khí trơ làm lớp chặn thay cho chất lỏng, phù hợp khi muốn tránh nhiễm chất lỏng chặn vào quy trình hoặc khi môi chất không cho phép dùng chất lỏng.
## Gợi ý quyết định
- Môi chất không nguy hiểm: ưu tiên phớt đơn.
- Môi chất nguy hiểm vừa: cân nhắc phớt đôi không tăng áp.
- Môi chất độc hại hoặc dễ cháy: ưu tiên phớt đôi tăng áp.
## Nguồn tham khảo
Tổng hợp từ khái niệm Arrangement trong API 682 và tài liệu kỹ thuật phổ biến.`],
['giam-sat-tinh-trang-phot-bao-tri-du-doan','s','Giám sát tình trạng phớt: từ cảm biến đến bảo trì dự đoán','Seal Condition Monitoring: From Sensors to Predictive Maintenance',`Nhiều nhà máy vẫn thay phớt theo lịch cố định hoặc chờ đến khi rò rỉ. Giám sát tình trạng cho phép phát hiện sớm hư hỏng và chỉ can thiệp khi thật sự cần.
## Những thông số thường theo dõi
- Áp suất và nhiệt độ của chất lỏng chặn hoặc đệm.
- Mức chất lỏng trong bình chứa và tốc độ hao hụt.
- Lưu lượng khí rò ở phớt khí khô.
- Nhiệt độ vỏ phớt và rung động của bơm.
## Từ dữ liệu đến cảnh báo
Dữ liệu từ cảm biến được truyền về hệ thống điều khiển hoặc phần mềm phân tích. Khi một thông số vượt ngưỡng hoặc xu hướng thay đổi bất thường, hệ thống cảnh báo để bảo trì có kế hoạch thay vì sửa chữa khẩn cấp.
## Lợi ích
- Giảm dừng máy ngoài kế hoạch.
- Kéo dài tuổi thọ phớt nhờ can thiệp đúng thời điểm.
- Có dữ liệu để phân tích nguyên nhân khi sự cố xảy ra.
## Lưu ý khi triển khai
Chọn cảm biến phù hợp vị trí lắp, định ngưỡng cảnh báo dựa trên dữ liệu thực tế và đào tạo người vận hành đọc cảnh báo.
## Nguồn tham khảo
Tổng hợp từ thực hành kỹ thuật phổ biến về giám sát tình trạng thiết bị quay.`]
];
const NW5=[
['phot-cho-hydro-thach-thuc-ro-ri-va-giron','g','Làm kín hydro: vì sao khó và vật liệu nào được dùng','Sealing Hydrogen: Why It Is Hard and Which Materials Are Used',`Hydro là chất mang năng lượng sạch đang được đầu tư mạnh, nhưng làm kín hydro lại là một trong những bài toán kỹ thuật khó nhất của máy nén và đường ống.
## Những thách thức chính
- Phân tử rất nhỏ và nhẹ nên dễ thấm qua nhiều loại polymer và kim loại, gây rò rỉ.
- Hydro có thể gây giòn kim loại (hydrogen embrittlement).
- Điều kiện làm việc khắc nghiệt: theo Freudenberg Sealing Technologies, áp suất có thể vượt 700 bar, nhiệt độ từ cryo đến trên 150 độ C.
- Hydro rất dễ cháy nên rò rỉ vừa nguy hiểm vừa gây tổn thất chi phí.
## Giải pháp được nêu trong ngành
Các hãng phát triển họ elastomer chịu hydro và giữ độ bền ở nhiệt độ cực đoan. Với máy nén ly tâm, tiêu chuẩn API 617 giới hạn vật liệu trong môi trường hydro ở mức giới hạn chảy dưới 120 ksi hoặc độ cứng dưới 34 HRC để tránh giòn hydro. Phớt khí khô và các gioăng tĩnh tương thích khí được dùng trong máy nén giàu hydro, và phớt khí khô còn giúp loại bỏ vấn đề nhiễm dầu thường gặp ở máy nén piston.
## Ý nghĩa với người dùng
- Chọn vật liệu theo dữ liệu thử nghiệm với hydro ở áp suất và nhiệt độ thực tế.
- Kiểm tra rò rỉ tĩnh và động trong điều kiện vận hành.
- Làm việc với nhà cung cấp có kinh nghiệm hydro.
## Nguồn tham khảo
Gasworld (Freudenberg Sealing Technologies), Greene Tweed, Turbomachinery Magazine. Bài viết do SNS-VN tổng hợp và diễn giải lại; tên thương hiệu thuộc về chủ sở hữu.`],
['may-nen-hydro-khong-dau-vong-piston-mang-ngan','g','Máy nén hydro không dầu: vòng piston, màng ngăn và bài toán vật liệu','Oil-Free Hydrogen Compressors: Piston Rings, Diaphragms and Materials',`Các ứng dụng lưu trữ và trạm nạp hydro đòi hỏi máy nén không dùng dầu để giữ độ tinh khiết của khí. Điều này đặt ra yêu cầu rất cao đối với vòng piston, bao kín và vật liệu.
## Máy nén piston không dầu
Theo Cook Compression, hydro là khí nhẹ với phân tử rất nhỏ nên khó làm kín. Việc ngăn rò rỉ phụ thuộc nhiều vào vòng piston và hộp bao kín làm từ vật liệu chuyên dụng. Hãng thiết kế vòng piston có hình học đặc biệt tạo các đường dòng phức tạp để hạn chế khí lọt qua, kết hợp kim loại chống giòn hydro và các loại polymer mới giảm mài mòn.
## Máy nén màng ngăn
Theo Technetics, máy nén màng ngăn là lựa chọn tiêu chuẩn cho hydro cấp điện tử và dược phẩm nhờ không gây nhiễm bẩn. Hãng nhận định sự cố thường bắt đầu tại các mặt tiếp xúc như vùng kẹp màng và mép làm kín, và rò rỉ nội bộ làm giảm công suất một cách âm thầm.
## Điều cần lưu ý
- Rò rỉ nội bộ làm lãng phí năng lượng nén và ảnh hưởng hiệu quả kinh tế của hydro xanh.
- Cần cân bằng độ cứng và độ bền mỏi với nguy cơ nứt do hydro, đặc biệt ở áp suất rất cao.
## Nguồn tham khảo
Oil and Gas News (Cook Compression), Technetics. Bài viết do SNS-VN tổng hợp và diễn giải lại; tên thương hiệu thuộc về chủ sở hữu.`],
['gioan-dan-hoi-rgd-khi-ap-cao','s','Giãn nở khí đột ngột (RGD): vì sao gioăng cao su hỏng trong khí áp cao','Rapid Gas Decompression: Why Elastomer Seals Fail in High-Pressure Gas',`Gioăng đàn hồi trong môi trường khí áp suất cao, đặc biệt là hydro và CO2, có thể bị hỏng kể cả khi vật liệu tương thích hóa học. Nguyên nhân thường liên quan đến hiện tượng giãn nở khí đột ngột (rapid gas decompression, RGD).
## Cơ chế hỏng
Ở áp suất cao, khí thấm vào gioăng. Khi áp suất giảm nhanh, khí bị mắc kẹt bên trong giãn nở và tạo bọt hoặc nứt gioăng từ bên trong. Theo Greene Tweed, hydro có độ thấm cao nên khi kết hợp với áp suất lớn, RGD trở thành vấn đề thực sự. Ngoài ra, nghiên cứu của Bộ Năng lượng Mỹ ghi nhận hydro bão hòa trong vật liệu seal ở nhiệt độ và áp suất cao làm thay đổi kích thước và cơ tính của gioăng.
## Cách hạn chế
- Chọn hợp chất elastomer đã được thử nghiệm RGD cho đúng loại khí và áp suất. Freudenberg cho biết có hơn 1.500 công thức vật liệu để phát triển theo ứng dụng.
- Cân nhắc elastomer fluor hóa (FFKM, FEPM) và các lớp phủ giảm ma sát hoặc cản khí.
- Kiểm soát tốc độ xả áp trong vận hành khi có thể.
## Nguồn tham khảo
Greene Tweed, Freudenberg Sealing Technologies, Bộ Năng lượng Mỹ (Hydrogen Program). Bài viết do SNS-VN tổng hợp và diễn giải lại; tên thương hiệu thuộc về chủ sở hữu.`],
['phot-khi-kho-nha-may-dien-co2-sieu-toi-han','g','Phớt khí khô cho nhà máy điện chu trình CO2 siêu tới hạn đầu tiên','Dry Gas Seals for the First Supercritical CO2 Power Cycle Plant',`Tại Houston, Texas, nhà máy điện thương mại đầu tiên dùng chu trình Allam oxy-fuel đã vận hành thử nghiệm quy mô 50 MW với máy nén CO2 siêu tới hạn (sCO2). Giải pháp làm kín cho máy nén này là một ví dụ về phớt khí khô trong điều kiện mới.
## Điều kiện làm việc
Theo John Crane, phớt được chọn là Type 28XP, phải làm việc với CO2 ở áp suất đến 178 bar và nhiệt độ đến 204 độ C tại vùng phớt. CO2 siêu tới hạn có mật độ rất cao nên đặt ra thách thức cho phớt khí.
## Cách thiết kế
- Dùng cấu hình phớt đơn với vòng polymer làm phần làm kín phụ, vì khí CO2 không độc hại.
- Do nhiệt độ cao ở tầng nén thứ tư, phớt được thiết kế để thêm một labyrinth phía trong, cho phép phun khí làm mát tạo rào cản nhiệt.
- Lượng rò rỉ còn lại phải được xử lý cẩn thận.
## Kết quả
Theo bài viết, các phớt khí khô được đưa vào vận hành thành công và hoạt động êm, đúng kỳ vọng thiết kế.
## Ý nghĩa
Chu trình CO2 siêu tới hạn và thu giữ carbon đang tạo ra các điều kiện mới cho phớt, và phớt khí khô là giải pháp được lựa chọn.
## Nguồn tham khảo
Pumps and Systems (tháng 6/2023), tài liệu trường hợp của John Crane. Bài viết do SNS-VN tổng hợp và diễn giải lại; tên thương hiệu thuộc về chủ sở hữu.`],
['lam-kin-co2-sieu-toi-han-ccus','g','Làm kín CO2 siêu tới hạn cho thu giữ carbon (CCUS): kinh nghiệm thực tế','Sealing Supercritical CO2 for Carbon Capture (CCUS): Practical Lessons',`Các công ty năng lượng đã dùng CO2 siêu tới hạn trong khai thác dầu tăng cường nhiều thập kỷ, thường với bơm ly tâm dùng phớt khí khô không tiếp xúc. Khi thu giữ và lưu trữ carbon (CCUS) phát triển, yêu cầu mới xuất hiện.
## Thực hành đã được chứng minh
Theo John Crane, từ cuối thập niên 1980, người dùng đã làm kín CO2 bằng phớt khí khô không tiếp xúc tối ưu cho chất lỏng gần điểm bay hơi. Cấu hình phớt đôi không tăng áp (tandem) được khuyến nghị cho các ứng dụng này, và lọc dòng xả của phớt là yếu tố then chốt để bảo đảm độ tin cậy.
## Thách thức mới ở tốc độ cao
Máy móc tốc độ cao dùng cho vận chuyển đường ống, bơm lại và thu giữ carbon làm nhiệt độ trong buồng phớt tăng. Cần tăng lưu lượng khí cấp cho phớt và làm mát khí cấp (thường lấy từ khí xả) để giữ nhiệt độ trong giới hạn thiết kế.
## Ví dụ về máy nén
Atlas Copco giới thiệu máy nén CO2 áp suất cao tám cấp dùng phớt khí khô động không tiếp xúc, và cho biết trong thử nghiệm thực địa, so với phớt vòng carbon tiêu chuẩn, phớt khí khô thải ra lượng CO2 chỉ bằng một phần nhỏ.
## Ý nghĩa
- Phớt khí khô là lựa chọn phổ biến cho CO2 áp suất cao.
- Cần tính toán nhiệt và lưu lượng khí cấp ngay từ thiết kế.
## Nguồn tham khảo
John Crane, Pumps and Systems, Atlas Copco. Bài viết do SNS-VN tổng hợp và diễn giải lại; tên thương hiệu thuộc về chủ sở hữu.`],
['vong-carbon-noi-va-phot-khi-kho-may-nen-co2','g','Vòng carbon nổi và phớt khí khô trong máy nén CO2: khi nào dùng loại nào','Floating Carbon Rings vs Dry Gas Seals in CO2 Compressors: When to Use Which',`Trong máy nén ly tâm, hai giải pháp làm kín thường được so sánh là vòng carbon nổi (floating carbon ring) và phớt khí khô. Mỗi loại có vai trò riêng.
## Vòng carbon nổi
Là các vòng phân đoạn bằng carbon ôm quanh trục, tạo khe hở rất nhỏ để hạn chế khí lọt. Cấu tạo đơn giản, chịu nhiệt và tốc độ cao, nhưng vẫn có lượng khí rò nhất định và cần xử lý khí rò.
## Phớt khí khô
Dùng màng khí giữa hai mặt phớt không tiếp xúc. Theo thông tin của Atlas Copco, trong thử nghiệm thực địa, so với vòng carbon tiêu chuẩn, phớt khí khô động thải ra lượng CO2 chỉ bằng một phần nhỏ, đồng thời chiều dài ngắn của phớt giúp thu gọn kích thước máy nén.
## Kết hợp cả hai
Trong thực tế, nhiều máy nén dùng tổ hợp vòng carbon nổi và phớt khí khô. Vòng carbon đóng vai trò phớt ngăn cách hoặc phớt phụ, phớt khí khô đảm nhiệm làm kín chính.
## Gợi ý lựa chọn
- Cần rò rỉ rất thấp và kiểm soát phát thải: ưu tiên phớt khí khô.
- Điều kiện nhiệt độ cao, môi chất bẩn hoặc yêu cầu đơn giản: cân nhắc vòng carbon.
- Xét tổng chi phí vòng đời và hệ thống hỗ trợ.
## Nguồn tham khảo
Atlas Copco (tài liệu máy nén CO2), tổng hợp thực hành ngành. Bài viết do SNS-VN tổng hợp và diễn giải lại; tên thương hiệu thuộc về chủ sở hữu.`]
];
const NW6=[
['lam-kin-bom-khu-man-nuoc-bien-nuoc-muoi','s','Làm kín bơm trong nhà máy khử mặn: thách thức của nước biển và nước muối','Sealing Pumps in Desalination Plants: Seawater and Brine Challenges',`Nhu cầu nước sạch tăng làm số lượng nhà máy khử mặn ngày càng nhiều. Quy trình nhiệt làm bay hơi rồi ngưng tụ nước biển, còn quy trình thẩm thấu ngược (RO) dùng bơm cao áp. Cả hai đều cần rất nhiều bơm và phớt cơ khí đáng tin cậy.
## Vì sao làm kín khó
Theo EagleBurgmann, hàm lượng muối cao của nước biển hoặc nước muối đậm đặc, các hóa chất trong nước muối và áp suất lên đến khoảng 60 bar đặt ra yêu cầu rất cao đối với bơm và phớt. Thiết kế và vật liệu của phớt vì vậy quyết định độ tin cậy và an toàn của hệ thống.
## Định hướng giải pháp
- Dùng các dòng phớt tiêu chuẩn hóa, thiết kế mô-đun để đáp ứng nhiều loại bơm.
- Chọn vật liệu chịu ăn mòn của muối và hóa chất.
- Có sẵn phụ tùng và hỗ trợ kỹ thuật để rút ngắn thời gian dừng máy.
## Điều cần lưu ý khi chọn phớt
Cần xác định rõ loại bơm (bơm nạp, bơm cao áp, bơm tuần hoàn nước muối), áp suất tại buồng phớt, hàm lượng cát và hạt rắn, cũng như yêu cầu về bảo trì.
## Nguồn tham khảo
EagleBurgmann (trang giải pháp cho nhà máy khử mặn). Bài viết do SNS-VN tổng hợp và diễn giải lại; tên thương hiệu thuộc về chủ sở hữu.`],
['du-an-khu-man-plan-32-cyclone','s','Các nhà máy khử mặn thực tế: Plan 32, tách cát bằng cyclone và phớt cho bơm cao áp','Real Desalination Projects: Plan 32, Cyclone Separators and High-Pressure Pump Seals',`Các dự án tham chiếu do EagleBurgmann công bố cho thấy cách làm kín thực tế tại một số nhà máy khử mặn trên thế giới.
## Một số ví dụ
- Nhà máy Tuaspring có công suất 318.500 mét khối nước uống mỗi ngày, được mô tả là lớn nhất Đông Nam Á, dùng nhiều bơm chìm Sulzer để lấy nước biển.
- Nhà máy La Caleta ở Tenerife, Tây Ban Nha, sản xuất 10.000 mét khối mỗi ngày, đáp ứng khoảng 40% nhu cầu của các cộng đồng xung quanh. Năm bơm tăng áp cao áp Sulzer ZF-200 dùng phớt dòng SHV, với áp suất buồng phớt 55 bar và tốc độ 1.679 vòng mỗi phút.
- Nhà máy Sur ở Oman dùng bơm nhiều tầng cao áp cho quy trình thẩm thấu ngược, làm kín bằng phớt SHV2.
## Hai kỹ thuật phụ trợ đáng chú ý
- Phớt cartridge Cartex-QN theo Plan 32 (cấp chất lỏng sạch từ bên ngoài) cho bơm làm việc với nước có tạp chất.
- Bộ tách cyclone ở Plan 11 để loại cát khỏi dòng chất lỏng đến phớt khi nước có nhiều cát.
## Bài học
Chọn đúng sơ đồ phụ trợ theo điều kiện thực tế (cát, áp suất, tốc độ) quan trọng không kém việc chọn bản thân phớt.
## Nguồn tham khảo
Trang dự án tham chiếu của EagleBurgmann. Số liệu do hãng công bố. Bài viết do SNS-VN tổng hợp và diễn giải lại; tên thương hiệu thuộc về chủ sở hữu.`],
['phot-cho-bom-ro-ksb-4hg-sulzer-mbn-ro','s','Phớt cho bơm RO: thiết kế của KSB và cách Sulzer giảm số phớt cần dùng','Seals for RO Pumps: KSB Design and How Sulzer Reduces Seal Count',`Bơm thẩm thấu ngược (RO) làm việc với nước biển ở áp suất cao. Một số nhà sản xuất bơm chọn cách thiết kế riêng cho phớt hoặc giảm số lượng phớt cần dùng.
## Phớt 4HG của KSB
Theo tài liệu của KSB, phớt 4HG là phớt đơn cân bằng, thiết kế động, dành cho dòng bơm HGM-RO trong ứng dụng nước biển, nhiệt độ chất lỏng tối đa 220 độ C. Ống bảo vệ trục được tích hợp trong phớt, cấu hình nhiều lò xo cho độ bền cao. Thiết kế mô-đun giúp lắp đặt không cần dụng cụ định vị hay điều chỉnh kích thước, bảo đảm lực ép đúng.
## Bơm MBN-RO của Sulzer
Theo tài liệu giới thiệu của Sulzer, bơm nhiều tầng MBN-RO có phớt cơ khí tích hợp ở phía truyền động (phía áp suất thấp) và không dùng phớt cơ khí ở phía áp suất cao, giúp bơm gọn và giảm điểm có nguy cơ rò rỉ.
## Điều người dùng có thể rút ra
- Thiết kế phớt gắn liền với thiết kế bơm giúp đơn giản lắp đặt.
- Giảm số lượng phớt là cách giảm rủi ro rò rỉ.
- Khi thay phớt, nên ưu tiên phớt tương thích với kích thước buồng phớt gốc.
## Nguồn tham khảo
KSB, Sulzer. Thông số do hãng công bố. Bài viết do SNS-VN tổng hợp và diễn giải lại; tên thương hiệu thuộc về chủ sở hữu.`],
['phot-don-toc-do-cao-bom-ep-nuoc','s','Vì sao phớt đơn tốc độ cao hay hỏng trong bơm ép nước biển','Why High-Speed Single Seals Often Fail in Seawater Injection Pumps',`Một tài liệu kỹ thuật của bộ phận phớt Flowserve phân tích trường hợp phớt đơn (Arrangement 1) làm việc ngắn hạn trong bơm ép nước biển tốc độ cao, và rút ra các bài học đáng chú ý.
## Điều kiện làm việc khắc nghiệt
Bơm ép nước thường là bơm thùng áp suất cao, tốc độ cao. Tốc độ chu vi lớn tạo lực ly tâm đáng kể và dòng chảy nhanh quanh phớt, khiến phớt chịu điều kiện nặng nề.
## Những phát hiện chính
- Phớt có tuổi thọ ngắn và mặt phớt mòn nặng.
- Áp suất buồng phớt phải duy trì đủ cao, thường nhờ bơm tăng áp ở phía hút, để tránh mặt phớt bị khô.
- Lúc khởi động, nếu áp suất chưa đủ, mặt phớt có thể chịu tác động tương tự như chạy khô.
## Hướng khắc phục
Kiểm tra quy trình khởi động và áp suất hút, chọn công nghệ mặt phớt phù hợp tốc độ cao thay vì mặt phẳng thông thường, và duy trì điều kiện buồng phớt ổn định.
## Điều cần lưu ý
Đây là phân tích từ một tài liệu kỹ thuật cụ thể, kết quả thực tế thay đổi theo từng bơm.
## Nguồn tham khảo
Tài liệu kỹ thuật của Flowserve về phớt Arrangement 1 trong dịch vụ ép nước. Bài viết do SNS-VN tổng hợp và diễn giải lại; tên thương hiệu thuộc về chủ sở hữu.`],
['quy-trinh-lap-dat-phot-co-khi-10-buoc','s','10 bước lắp đặt phớt cơ khí đúng cách để tránh hỏng sớm','10 Steps to Install a Mechanical Seal Correctly and Avoid Early Failure',`Phần lớn sự cố phớt cơ khí đến từ khâu lắp đặt. Tuân thủ một quy trình rõ ràng giúp tăng tuổi thọ phớt.
## Trước khi lắp
- Kiểm tra bơm: độ đảo trục, độ lệch tâm, độ rơ dọc trục và tình trạng ổ trục.
- Làm sạch trục và buồng phớt, kiểm tra vết xước và bavia.
- Đối chiếu mã phớt, vật liệu và kích thước với bản vẽ.
## Trong khi lắp
- Giữ mặt phớt sạch, không chạm tay trực tiếp vào bề mặt làm kín.
- Bôi trơn gioăng bằng chất tương thích, không dùng dầu mỡ không phù hợp.
- Lắp phớt cartridge theo hướng dẫn, chỉ tháo kẹp định vị sau khi siết xong.
- Siết bu lông đều và đúng mô-men.
## Sau khi lắp
- Xả khí và cấp chất lỏng đầy đủ cho buồng phớt trước khi chạy.
- Kiểm tra hệ thống phụ trợ và đường xả.
- Chạy thử, theo dõi rò rỉ, nhiệt độ và rung động.
## Lưu ý
Luôn làm theo hướng dẫn của nhà sản xuất cho từng dòng phớt. Đào tạo kỹ thuật viên lắp đặt là khoản đầu tư hiệu quả.
## Nguồn tham khảo
Tổng hợp từ thực hành kỹ thuật phổ biến trong lắp đặt phớt cơ khí.`],
['silicon-carbide-thieu-ket-va-lien-ket-phan-ung','s','Silicon carbide thiêu kết và liên kết phản ứng: khác nhau thế nào','Sintered vs Reaction-Bonded Silicon Carbide: What Is the Difference',`Silicon carbide (SiC) là vật liệu mặt phớt phổ biến nhờ độ cứng cao, chịu mài mòn và dẫn nhiệt tốt. Tiêu chuẩn API 682 bản thứ tư chấp nhận cả hai loại SiC làm vật liệu mặt phớt mặc định. Tuy nhiên hai loại này có điểm khác nhau cần biết.
## SiC liên kết phản ứng (RBSiC)
Được tạo ra bằng cách cho silicon nóng chảy thấm vào hỗn hợp SiC và carbon. Sản phẩm chứa một lượng silicon tự do. Ưu điểm là chi phí thấp hơn, nhưng silicon tự do có thể bị tấn công bởi một số hóa chất mạnh như kiềm đậm đặc hoặc axit đặc biệt.
## SiC thiêu kết (SSiC)
Được thiêu kết ở nhiệt độ rất cao không có silicon tự do. Chịu ăn mòn hóa học tốt hơn và phù hợp nhiều loại môi chất hơn, thường có giá cao hơn.
## Cách chọn
- Môi chất ăn mòn mạnh hoặc pH cực đoan: ưu tiên SSiC.
- Dịch vụ thông thường với nước hoặc hydrocarbon: RBSiC thường đáp ứng tốt.
- Luôn kiểm tra bảng tương thích hóa học của nhà sản xuất.
## Nguồn tham khảo
Pumps and Systems, tổng hợp kiến thức vật liệu kỹ thuật phổ biến. Bài viết do SNS-VN tổng hợp.`]
];
const IND2=[
['petrochemicals-and-chemicals',`Ngành hóa dầu và hóa chất vận hành liên tục với những môi chất ăn mòn, độc hại, dễ cháy hoặc có độ nhớt cao. Một phớt cơ khí được chọn đúng giúp giảm rò rỉ, bảo vệ người vận hành và môi trường, đồng thời kéo dài thời gian giữa hai lần bảo dưỡng. Bài viết này tổng hợp những điểm cần cân nhắc khi chọn giải pháp làm kín cho bơm, máy khuấy và máy nén trong nhà máy hóa dầu và hóa chất.
## Đặc thù của ngành hóa dầu và hóa chất
Trong cùng một nhà máy có thể gặp hàng chục loại môi chất khác nhau, từ dung môi, axit, kiềm đến monome và polymer. Điều kiện vận hành thay đổi theo từng công đoạn, vì vậy không có một loại phớt phù hợp cho tất cả. Việc chọn phớt cần dựa trên thành phần thực tế của môi chất, nhiệt độ, áp suất và yêu cầu an toàn.
## Các nhóm môi chất và thách thức thường gặp
- Axit và kiềm mạnh: ăn mòn vật liệu mặt phớt, gioăng và chi tiết kim loại.
- Dung môi và hydrocarbon dễ cháy: nguy cơ cháy nổ nếu rò rỉ, yêu cầu phát thải rất thấp.
- Môi chất độc hại: cần cấu hình phớt đôi để ngăn tuyệt đối môi chất ra ngoài.
- Polymer và chất lỏng nhớt: dễ đóng cặn hoặc kết tinh tại mặt phớt khi nhiệt độ thay đổi.
- Huyền phù chứa hạt rắn: mài mòn mặt phớt nhanh nếu không có biện pháp xả hoặc lọc.
## Cấu hình phớt theo mức độ nguy hiểm
Với môi chất ít nguy hiểm, phớt đơn kèm sơ đồ xả đơn giản như Plan 11 hoặc làm mát như Plan 21 và Plan 23 thường đủ. Với môi chất nguy hiểm vừa, phớt đôi không tăng áp theo Plan 52 tạo thêm một lớp dự phòng. Với môi chất độc hại hoặc dễ cháy, phớt đôi tăng áp theo Plan 53 hoặc Plan 54 cho phép chất lỏng chặn luôn có áp cao hơn môi chất nên môi chất không thoát ra ngoài. Các cấu hình này được chuẩn hóa trong API 682.
## Vật liệu cần chú ý
Mặt phớt thường dùng silicon carbide thiêu kết cho môi chất ăn mòn mạnh, hoặc tungsten carbide khi cần độ bền va đập. Gioăng phụ có thể dùng FFKM, PTFE hoặc các loại elastomer chịu hóa chất, còn chi tiết kim loại có thể là thép không gỉ 316L, duplex hoặc hợp kim Hastelloy tùy mức độ ăn mòn. Cần đối chiếu bảng tương thích hóa học của nhà sản xuất cho từng môi chất.
## Phớt cho máy khuấy và bồn phản ứng
Máy khuấy có trục dài, dễ rung và lệch trục, thường làm việc trong chân không hoặc dưới áp suất. Phớt đôi dạng cartridge kèm chất lỏng chặn là lựa chọn phổ biến vì ngăn môi chất ra ngoài và ngăn không khí hoặc chất lỏng chặn lọt vào sản phẩm khi cần.
## Quản lý phát thải và an toàn
Nhiều nhà máy áp dụng chương trình phát hiện và sửa rò rỉ (LDAR) để kiểm soát phát thải VOC. Phớt có hệ thống giám sát áp suất, nhiệt độ và mức chất lỏng chặn giúp phát hiện sớm bất thường trước khi rò rỉ lan rộng.
## Sự cố thường gặp
- Kết tinh hoặc đóng cặn tại mặt phớt khi dừng máy.
- Hơi hóa chất lỏng tại mặt phớt do nhiệt sinh ra.
- Ăn mòn kẽ và ăn mòn ứng suất ở chi tiết kim loại.
- Sốc nhiệt khi thay đổi nhiệt độ đột ngột.
## Thông tin cần cung cấp khi yêu cầu báo giá
- Tên và nồng độ môi chất, độ nhớt, hàm lượng hạt rắn.
- Nhiệt độ và áp suất tại buồng phớt.
- Loại bơm hoặc máy khuấy, kích thước trục, tốc độ quay.
- Yêu cầu về tiêu chuẩn, phát thải và an toàn.
## Tư vấn giải pháp làm kín cho nhà máy hóa dầu và hóa chất
SNS-VN hỗ trợ tư vấn lựa chọn phớt cơ khí, hệ thống phụ trợ và dịch vụ bảo trì cho các nhà máy hóa dầu, hóa chất, phân bón và polymer. Hãy liên hệ để được tư vấn theo điều kiện cụ thể của bạn.`],
['power',`Ngành điện lực, từ nhiệt điện than, điện khí đến các nhà máy điện công nghiệp, phụ thuộc vào hàng trăm bơm, quạt và máy nén làm việc liên tục. Một sự cố phớt ở thiết bị quan trọng có thể buộc tổ máy giảm tải hoặc dừng ngoài kế hoạch, gây thiệt hại lớn. Bài viết này trình bày các ứng dụng phớt cơ khí chính trong nhà máy điện và những điểm cần lưu ý khi lựa chọn.
## Các thiết bị quay quan trọng trong nhà máy điện
- Bơm cấp nước nồi hơi: cấp nước ở nhiệt độ và áp suất cao cho lò hơi.
- Bơm nước ngưng và bơm tuần hoàn nước làm mát.
- Bơm bùn của hệ thống khử lưu huỳnh khí thải (FGD).
- Bơm tro xỉ và các bơm vận chuyển môi chất mài mòn.
- Máy nén khí nhiên liệu cho tua-bin khí và máy nén khí công nghiệp.
## Bơm cấp nước nồi hơi: điều kiện khắc nghiệt
Nước cấp nồi hơi có nhiệt độ cao, gần điểm sôi nên dễ hóa hơi tại mặt phớt nếu làm mát không đủ. Phớt cho dịch vụ này thường dùng cấu hình chịu nhiệt như phớt ống xếp kim loại, kết hợp sơ đồ phụ trợ làm mát như Plan 23 để giữ nhiệt độ mặt phớt ổn định. Chất lượng nước và quy trình khởi động ảnh hưởng trực tiếp đến tuổi thọ phớt.
## Bơm bùn khử lưu huỳnh (FGD)
Bùn đá vôi trong hệ thống FGD chứa hạt rắn mài mòn và có tính ăn mòn. Phớt cho bơm bùn cần mặt phớt cứng như silicon carbide, thiết kế chống kẹt hạt và dòng xả sạch để bảo vệ mặt phớt, ví dụ sơ đồ Plan 32 hoặc nước làm sạch bên ngoài. Phớt dạng chia đôi cũng được dùng để giảm thời gian bảo trì.
## Phớt vòng carbon cho tua-bin và thiết bị quay tốc độ cao
Phớt vòng carbon phân đoạn được dùng phổ biến cho tua-bin hơi và máy nén tốc độ cao nhờ chịu nhiệt và tốc độ tốt, đồng thời hạn chế khí hoặc hơi lọt dọc trục.
## Điện khí và máy nén
Các nhà máy điện khí dùng máy nén khí nhiên liệu, và nhiều nơi lựa chọn phớt khí khô để giảm rò rỉ và bỏ hệ thống dầu làm kín. Hệ thống khí cấp cho phớt cần sạch, khô và đúng áp suất.
## Bảo trì theo cơ hội dừng máy
Nhà máy điện thường lên kế hoạch bảo trì theo kỳ đại tu. Việc chuẩn bị sẵn phớt dạng cartridge dự phòng, lập danh mục phụ tùng và đào tạo kỹ thuật viên giúp rút ngắn thời gian dừng máy.
## Lợi ích kinh tế
- Giảm nguy cơ dừng tổ máy ngoài kế hoạch.
- Giảm tiêu hao nước làm mát và nước xả.
- Giảm chi phí bảo trì nhờ tuổi thọ phớt cao hơn.
## Tư vấn giải pháp làm kín cho nhà máy điện
SNS-VN hỗ trợ tư vấn lựa chọn phớt cơ khí, phớt vòng carbon, phớt khí khô và hệ thống phụ trợ cho nhiệt điện, điện khí và các nhà máy điện công nghiệp. Hãy liên hệ để được báo giá.`],
['other-industries',`Bên cạnh dầu khí, hóa chất và điện lực, phớt cơ khí còn xuất hiện ở rất nhiều ngành công nghiệp khác, mỗi ngành có yêu cầu riêng về vệ sinh, mài mòn, độ bền và chi phí. Bài viết này giới thiệu các ngành thường gặp và những điều cần lưu ý khi chọn phớt.
## Dược phẩm và thực phẩm
Yêu cầu hàng đầu là vệ sinh và không nhiễm bẩn sản phẩm. Phớt cần có vật liệu đạt tiêu chuẩn tiếp xúc thực phẩm hoặc dược phẩm, bề mặt dễ làm sạch và chịu được quy trình vệ sinh tại chỗ (CIP) và tiệt trùng bằng hơi (SIP). Với quy trình vô trùng, phớt đôi có chất lỏng chặn là nước hoặc hơi thường được dùng để ngăn vi sinh xâm nhập.
## Khai khoáng và xi măng
Môi trường có bụi, cát và hạt rắn gây mài mòn rất mạnh. Mặt phớt bằng silicon carbide hoặc tungsten carbide và thiết kế chống kẹt hạt giúp tăng tuổi thọ. Với bơm bùn cỡ lớn, phớt dạng chia đôi và dòng xả nước sạch là các giải pháp phổ biến.
## Cấp thoát nước và xử lý nước thải
Bơm nước sạch yêu cầu phớt đơn giản, giá hợp lý, còn bơm nước thải cần phớt chịu được sợi, cặn và chất rắn lơ lửng. Phớt chia đôi giúp bảo trì thuận tiện cho các bơm lớn khó tháo rời.
## Giấy và bột giấy
Bột giấy có sợi và nồng độ cao có thể làm tắc, kẹt phớt. Cần thiết kế phớt có không gian rộng cho sợi, dòng xả sạch và vật liệu chống mài mòn.
## Đóng tàu và hàng hải
Phớt cho hệ thống đẩy tàu và các bơm dằn tàu phải chịu nước biển, rung động và điều kiện lắp đặt chật hẹp. Phớt chia đôi và vật liệu chống ăn mòn nước biển là lựa chọn thường gặp.
## Hầm ngầm và thi công
Máy đào hầm (TBM) cần phớt bảo vệ ổ đỡ chính khỏi bùn, đất và nước dưới áp suất cao, đòi hỏi độ bền và khả năng chịu mài mòn rất cao.
## Thép và luyện kim
Các bơm nước làm mát, bơm tẩy gỉ và bơm xử lý nước có hạt rắn hoặc nhiệt độ cao cần phớt chịu nhiệt và mài mòn.
## Gợi ý chung khi chọn phớt cho ngành đặc thù
- Xác định rõ yêu cầu riêng của ngành: vệ sinh, mài mòn hay ăn mòn.
- Chọn vật liệu mặt phớt và gioăng phù hợp môi chất và quy trình vệ sinh.
- Ưu tiên phớt dạng cartridge hoặc phớt chia đôi khi thiết bị khó bảo trì.
- Xét tổng chi phí vòng đời thay vì chỉ giá mua.
## Tư vấn theo từng ngành
SNS-VN hỗ trợ tư vấn lựa chọn phớt cơ khí cho nhiều ngành công nghiệp khác nhau. Hãy liên hệ và cho chúng tôi biết môi chất, thiết bị và điều kiện vận hành để được tư vấn phù hợp.`]
];
const PD2=[
['agitator-mechanical-seal',`Phớt cơ khí cho máy khuấy (agitator mechanical seal) làm kín trục máy khuấy trong bồn phản ứng, bồn trộn và bồn chứa. Đây là ứng dụng khó hơn bơm vì trục dài, nhiều rung động và thường làm việc dưới áp suất hoặc chân không.
## Đặc thù của máy khuấy
Máy khuấy thường lắp thẳng đứng, trục dài nên dễ lệch tâm và đảo trục. Phớt phải bù được độ lệch này mà không tăng mài mòn. Khác với bơm, không có dòng chất lỏng tuần hoàn qua phớt nên việc làm mát và bôi trơn phải được thiết kế riêng.
## Các cấu hình phổ biến
- Phớt đơn: dùng cho môi chất không nguy hiểm và áp suất thấp.
- Phớt đôi bôi trơn bằng chất lỏng chặn (Plan 52 hoặc 53): dùng cho môi chất độc hại hoặc dễ cháy.
- Phớt đôi chạy khô dùng khí chặn như nitơ: tránh dùng chất lỏng chặn và hạn chế nhiễm bẩn sản phẩm.
## Thiết kế chịu lệch trục
Phớt dạng cartridge có ổ đỡ tích hợp giúp giữ mặt phớt đúng vị trí dù trục rung. Thiết kế phần tĩnh bù lệch tâm và khe hở rộng quanh trục giúp phớt làm việc ổn định. Dạng cartridge còn rút ngắn thời gian lắp đặt.
## Yêu cầu vệ sinh và vật liệu
Trong dược phẩm và thực phẩm, phớt cần vật liệu đạt tiêu chuẩn tiếp xúc sản phẩm, bề mặt dễ làm sạch và chịu được vệ sinh tại chỗ (CIP) và tiệt trùng bằng hơi (SIP). Trong hóa chất, thường dùng thép 316L hoặc hợp kim, mặt phớt silicon carbide và carbon, gioăng FFKM hoặc PTFE.
## Lưu ý vận hành
- Duy trì áp suất chất lỏng chặn cao hơn áp suất bồn.
- Tránh để phớt chạy khô khi dùng loại bôi trơn bằng chất lỏng.
- Theo dõi rung động và nhiệt độ vùng phớt.
## Ứng dụng
Bồn phản ứng, bồn trộn và bồn chứa trong ngành hóa chất, dược phẩm, thực phẩm, sơn và polymer.
## Tư vấn
SNS-VN hỗ trợ tư vấn phớt cho máy khuấy theo kích thước trục, áp suất bồn và môi chất. Hãy liên hệ để được báo giá.`],
['seal-auxiliary-systems-for-pumps',`Hệ thống phụ trợ phớt cho bơm (seal auxiliary systems) cung cấp, làm mát và duy trì chất lỏng chặn hoặc chất lỏng đệm cho phớt cơ khí. Một phớt tốt nhưng hệ thống phụ trợ kém vẫn có thể hỏng sớm, nên đây là phần không thể bỏ qua.
## Hệ thống phụ trợ làm gì
Hệ thống tạo ra môi trường làm việc ổn định cho phớt: giữ chất lỏng chặn ở áp suất và nhiệt độ đúng, tuần hoàn để tản nhiệt và giám sát tình trạng. Các cấu hình được chuẩn hóa thành sơ đồ (piping plan) trong API 682.
## Các sơ đồ thường gặp
- Plan 52: bình chứa chất lỏng đệm không tăng áp cho phớt đôi không tăng áp.
- Plan 53A: bình chứa có áp, tuần hoàn bằng vòng bơm trong phớt.
- Plan 53B: bình tích áp dạng màng, áp suất do khí nitơ.
- Plan 53C: bình tích áp dạng piston, áp suất bám theo áp suất bơm.
- Plan 54: cấp chất lỏng chặn có áp từ hệ thống bên ngoài.
## Các thành phần chính
Bình chứa hoặc bình tích áp, bộ làm mát bằng không khí hoặc nước, đồng hồ và cảm biến áp suất, nhiệt độ, mức, công tắc cảnh báo, đường ống và van, cùng nguồn khí nitơ khi cần. Tất cả thường được lắp trọn bộ trên một khung để dễ vận chuyển và lắp đặt.
## Chọn chất lỏng chặn
Chất lỏng chặn phải tương thích với môi chất, không đóng cặn hoặc bốc hơi ở điều kiện làm việc và phù hợp nhiệt độ môi trường. Nước, hỗn hợp glycol và dầu tổng hợp là các lựa chọn thường gặp.
## Giám sát và bảo trì
- Theo dõi mức chất lỏng để phát hiện rò rỉ ở phớt trong hoặc ngoài.
- Theo dõi áp suất để bảo đảm áp suất chặn cao hơn áp suất bơm.
- Theo dõi nhiệt độ để cảnh báo mặt phớt bị quá nhiệt.
- Bổ sung chất lỏng và kiểm tra theo chu kỳ.
## Tư vấn
SNS-VN hỗ trợ thiết kế và cung cấp hệ thống phụ trợ phớt theo API 682 phù hợp với bơm và môi chất của bạn. Hãy liên hệ để được báo giá.`],
['dry-gas-seal-support-systems-for-compressors',`Hệ thống hỗ trợ phớt khí khô cho máy nén (gas panel) cấp khí sạch, khô, đúng áp suất và lưu lượng cho phớt khí khô, đồng thời giám sát tình trạng phớt. Chất lượng khí cấp quyết định phần lớn độ tin cậy của phớt khí khô.
## Vì sao cần hệ thống hỗ trợ
Màng khí giữa hai mặt phớt chỉ dày vài micromet nên chỉ cần hạt bụi hoặc giọt chất lỏng cũng có thể làm hỏng phớt. Hệ thống hỗ trợ bảo đảm khí cấp luôn sạch, khô và có áp suất cao hơn buồng phớt.
## Các dòng khí trong hệ thống
- Khí làm kín chính: khí công nghệ đã lọc, cấp cho phớt chính.
- Khí làm kín phụ: thường là nitơ cho phớt thứ hai.
- Khí ngăn cách: nitơ hoặc không khí sạch cấp cho phớt ngăn cách, bảo vệ ổ trục.
## Thiết bị chính
- Bộ lọc, thường có lọc tách giọt, để loại hạt rắn và chất lỏng.
- Van điều áp và van điều khiển bảo đảm chênh áp ổn định.
- Đồng hồ đo lưu lượng, cảm biến áp suất và chênh áp.
- Bộ gia nhiệt khi khí dễ ngưng tụ.
- Bộ tăng áp khi chênh áp tự nhiên không đủ lúc khởi động.
## Giám sát và cảnh báo
Chênh áp qua bộ lọc tăng báo hiệu lọc bẩn. Lưu lượng khí xả của phớt chính tăng bất thường cảnh báo mặt phớt đang mòn. Các tín hiệu này nên được đưa về hệ thống điều khiển để cảnh báo sớm và cho phép dừng máy an toàn.
## Vấn đề ngưng tụ
Khi khí giãn nở qua van điều áp, nhiệt độ giảm và hydrocarbon nặng có thể ngưng tụ. Giải pháp là gia nhiệt khí cấp, bọc nhiệt đường ống và chọn điểm lấy khí hợp lý.
## Tiêu chuẩn tham chiếu
Thiết kế thường tham chiếu API 692 và API 617. Hãy đối chiếu bản hiện hành khi lập yêu cầu kỹ thuật.
## Tư vấn
SNS-VN hỗ trợ tư vấn và cung cấp hệ thống hỗ trợ phớt khí khô theo điều kiện máy nén của bạn. Hãy liên hệ để được báo giá.`],
['dry-gas-seal-and-support-system-for-pipeline-compressor',`Phớt khí khô và hệ thống hỗ trợ cho máy nén đường ống phục vụ các trạm nén khí thiên nhiên chạy liên tục, thường đặt ở nơi xa và ít người trực. Độ tin cậy và khả năng giám sát từ xa là yêu cầu quan trọng nhất.
## Đặc điểm của máy nén đường ống
Trạm nén thường vận hành tự động, khởi động và dừng nhiều lần theo nhu cầu vận chuyển khí. Khí đường ống có thể chứa hơi nước, hydrocarbon nặng và hạt bụi từ đường ống, nên chất lượng khí cấp cho phớt cần được xử lý kỹ.
## Thách thức chính
- Ngưng tụ chất lỏng khi khí giãn nở qua van điều áp.
- Hạt rắn từ đường ống làm hỏng khe hở phớt.
- Khởi động và dừng máy nhiều lần làm mặt phớt chịu va chạm khi chưa có màng khí.
- Phát thải methane lúc đứng yên và khi xả áp.
## Giải pháp thiết kế
Hệ thống hỗ trợ gồm lọc nhiều cấp, gia nhiệt khí cấp, nguồn nitơ cho khí phụ và khí ngăn cách, cùng van điều áp ổn định chênh áp. Khi máy dừng ở trạng thái giữ áp, buồng phớt vẫn chịu áp khí đường ống nên cần xử lý khí rò rỉ tĩnh.
## Giám sát từ xa
Tín hiệu áp suất, lưu lượng xả và chênh áp lọc được truyền về hệ thống điều khiển và SCADA. Dữ liệu này giúp phát hiện sớm sự suy giảm của phớt và lập kế hoạch bảo trì mà không cần người trực tại chỗ.
## Chuyển đổi từ phớt dầu
Nhiều trạm cũ dùng hệ thống dầu làm kín. Chuyển sang phớt khí khô giúp bỏ hệ thống dầu, giảm bảo trì và giảm phát thải, nhưng cần đánh giá lại không gian lắp đặt, nguồn khí và hệ thống điều khiển.
## Bảo trì
- Thay lõi lọc đúng chu kỳ.
- Kiểm tra bộ gia nhiệt và đường ống bọc nhiệt.
- Kiểm tra nguồn khí nitơ.
- Dự phòng phớt dạng cartridge để thay nhanh.
## Tư vấn
SNS-VN hỗ trợ tư vấn phớt khí khô và hệ thống hỗ trợ cho trạm nén đường ống. Hãy liên hệ để được báo giá.`],
['split-mechanical-seal',`Phớt cơ khí dạng chia đôi (split mechanical seal) được tách thành hai nửa, có thể lắp hoặc thay mà không cần tháo bơm hay động cơ. Đây là giải pháp hiệu quả cho thiết bị lớn, khó tháo rời hoặc cần giảm thời gian dừng máy.
## Cấu tạo
Phớt gồm hai nửa vòng mặt phớt tĩnh và động, gioăng và các chi tiết kim loại được ghép lại quanh trục. Các mối ghép được thiết kế để mặt phớt đạt độ phẳng và độ kín như phớt nguyên khối.
## Ưu điểm
- Lắp đặt không cần tháo khớp nối hay động cơ.
- Rút ngắn đáng kể thời gian dừng máy.
- Thay thế được cho bao kín tết, giảm rò rỉ và hao nước làm mát.
- Phù hợp với thiết bị lớn như bơm, quạt, máy khuấy và trục tàu.
## Ứng dụng điển hình
Bơm nước và nước thải cỡ lớn, bơm tuần hoàn, quạt công nghiệp, máy trộn và thiết bị trong ngành giấy, xi măng, điện và hóa chất.
## Lưu ý khi lựa chọn
- Giới hạn áp suất và tốc độ của phớt chia đôi thường thấp hơn phớt cartridge nguyên khối, cần kiểm tra thông số của nhà sản xuất.
- Mối ghép gioăng cần được lắp đúng và sạch để tránh rò rỉ.
- Mặt phớt cần giữ sạch tuyệt đối khi lắp.
## Lắp đặt đúng cách
Kiểm tra độ đảo và độ lệch tâm của trục, làm sạch trục, ghép hai nửa theo đúng hướng dẫn, siết bu lông đều rồi mới tháo kẹp định vị. Sau khi lắp, cấp chất lỏng đầy đủ trước khi chạy.
## Chi phí vòng đời
Giá mua có thể cao hơn phớt thông thường nhưng tiết kiệm chi phí dừng máy và nhân công tháo lắp, nên thường có lợi về tổng chi phí vòng đời với thiết bị lớn.
## Tư vấn
SNS-VN hỗ trợ tư vấn phớt chia đôi theo kích thước trục, áp suất và môi chất. Hãy liên hệ để được báo giá.`],
['carbon-ring-seal',`Phớt vòng carbon (carbon ring seal) là phớt dạng phân đoạn bằng vật liệu carbon, làm kín trục tốc độ cao ở nhiệt độ cao với lượng rò rỉ thấp. Loại phớt này được dùng nhiều trong tua-bin, máy nén ly tâm và làm phớt ngăn cách.
## Cấu tạo và nguyên lý
Mỗi vòng gồm nhiều đoạn carbon ghép lại, được giữ ôm sát trục bằng lò xo vòng. Khe hở giữa vòng và trục rất nhỏ nên hạn chế khí hoặc hơi lọt dọc trục. Vòng có thể nổi theo độ lệch tâm của trục.
## Ưu điểm
- Chịu được nhiệt độ cao và tốc độ lớn.
- Cấu tạo đơn giản, bền và dễ thay.
- Làm việc ổn định với khí, hơi và một số môi chất.
- Mài mòn từ từ, dễ theo dõi.
## Vật liệu và trục
Vòng thường làm bằng carbon graphite có tẩm chất phụ gia để tăng độ bền và chống mòn. Phần trục tiếp xúc cần được xử lý bề mặt cứng để chịu mài mòn và giữ độ nhám phù hợp.
## Ứng dụng
- Tua-bin hơi và tua-bin khí.
- Máy nén ly tâm, đặc biệt làm phớt ngăn cách bảo vệ ổ trục khỏi khí rò và dầu.
- Thiết bị quay tốc độ cao trong nhà máy điện và lọc hóa dầu.
## So sánh với phớt khí khô
Phớt vòng carbon có rò rỉ lớn hơn phớt khí khô nên thường dùng ở vị trí ngăn cách hoặc ở thiết bị không yêu cầu rò rỉ cực thấp. Phớt khí khô phù hợp khi cần kiểm soát phát thải nghiêm ngặt.
## Bảo trì
Theo dõi lượng khí rò và nhiệt độ vùng phớt, kiểm tra độ mòn vòng và trục theo chu kỳ, thay vòng khi khe hở vượt giới hạn của nhà sản xuất.
## Tư vấn
SNS-VN hỗ trợ tư vấn và cung cấp phớt vòng carbon theo thiết bị của bạn. Hãy liên hệ để được báo giá.`],
['bearing-protector',`Bộ bảo vệ vòng bi (bearing protector, còn gọi bearing isolator) ngăn bụi, nước và tạp chất xâm nhập vào gối đỡ, đồng thời giữ dầu bôi trơn bên trong. Vòng bi hỏng sớm là một trong những nguyên nhân phổ biến gây dừng máy, và nhiễm bẩn là thủ phạm hàng đầu.
## Nguyên lý hoạt động
Bộ bảo vệ gồm một phần quay theo trục và một phần đứng yên gắn vào nắp ổ trục. Giữa hai phần là mê cung hoặc khe hở nhỏ, kết hợp rãnh thoát để dầu rò quay về gối đỡ và đẩy tạp chất ra ngoài. Nhiều loại dùng gioăng chuyển động hoặc mặt từ để bịt kín khi máy dừng.
## Các dạng thường gặp
- Mê cung không tiếp xúc: đơn giản, bền, ít mài mòn.
- Bộ cách ly có gioăng chuyển động: bịt kín tốt hơn khi dừng máy.
- Dạng mặt từ: kín cao, dùng ở nơi môi trường khắc nghiệt.
## Lợi ích
- Kéo dài tuổi thọ vòng bi và dầu bôi trơn.
- Giảm số lần dừng máy do hỏng ổ trục.
- Hoạt động không tiếp xúc nên ít làm mòn trục.
- Giảm rò dầu ra môi trường.
## Ứng dụng
Bơm, động cơ, hộp số, quạt và máy quay trong nhà máy công nghiệp. Nhiều tiêu chuẩn bơm thường ưu tiên bảo vệ ổ trục dạng không tiếp xúc.
## Lắp đặt đúng cách
- Kiểm tra độ nhám, độ đảo và đường kính trục.
- Lắp cổng thoát ở vị trí thấp nhất.
- Làm sạch gối đỡ và dùng dầu đúng loại.
## Sự cố thường gặp
Trục bị trầy xước, lắp sai hướng cổng thoát, khe hở không đúng hoặc chất bẩn bám làm giảm hiệu quả bảo vệ.
## Tư vấn
SNS-VN hỗ trợ tư vấn bộ bảo vệ vòng bi theo kích thước trục và điều kiện môi trường. Hãy liên hệ để được báo giá.`],
['materials',`Vật liệu làm phớt quyết định khả năng chịu mài mòn, ăn mòn và nhiệt độ của phớt cơ khí. Chọn sai vật liệu có thể làm phớt hỏng chỉ sau vài giờ dù thiết kế rất tốt.
## Vật liệu mặt phớt
- Carbon graphite: tự bôi trơn, chịu chạy khô ngắn hạn, thường dùng làm mặt mềm.
- Silicon carbide (SiC): rất cứng, chịu mài mòn, dẫn nhiệt tốt, có loại thiêu kết và liên kết phản ứng.
- Tungsten carbide: bền va đập, hợp với môi chất có hạt rắn và áp suất cao.
- Ceramic alumina: giá thấp, dùng cho nước và hóa chất nhẹ.
- Mặt phủ kim cương hoặc DLC: giảm ma sát và hạn chế hỏng khi chạy khô.
## Cặp mặt phớt
Thông thường một mặt cứng ghép với một mặt mềm, ví dụ SiC với carbon. Với môi chất có hạt rắn, dùng cặp hai mặt cứng như SiC với SiC hoặc tungsten carbide với SiC để chống mài mòn.
## Gioăng đàn hồi
- NBR: dùng cho dầu khoáng và nước, giá thấp.
- EPDM: tốt với nước, hơi nước và một số hóa chất.
- FKM: chịu dầu, nhiên liệu và nhiệt độ khá cao.
- FFKM: chịu hầu hết hóa chất và nhiệt độ cao, giá cao.
- PTFE: trơ hóa học, dùng cho môi chất ăn mòn.
## Chi tiết kim loại
Thép không gỉ 316 cho đa số ứng dụng, duplex cho môi trường clorua, hợp kim Hastelloy hoặc Alloy 20 cho axit mạnh. Lò xo và ống xếp cần chọn theo ăn mòn và nhiệt độ.
## Cách chọn vật liệu
- Xác định môi chất, nồng độ, nhiệt độ và áp suất.
- Kiểm tra hạt rắn, khả năng chạy khô và mức độ mài mòn.
- Đối chiếu bảng tương thích hóa học của nhà sản xuất.
## Tư vấn
SNS-VN hỗ trợ tư vấn lựa chọn vật liệu phớt theo môi chất và điều kiện vận hành. Hãy liên hệ để được báo giá.`]
];
const PD3=[
['sealing-components',`Linh kiện làm kín (sealing components) gồm các chi tiết dùng để chế tạo, sửa chữa và thay thế cho phớt cơ khí như vòng mặt phớt, ống xếp, lò xo, gioăng O-ring và các chi tiết kim loại. Chất lượng của từng chi tiết ảnh hưởng trực tiếp đến độ kín và tuổi thọ của cả bộ phớt.
## Các nhóm linh kiện chính
- Vòng mặt phớt: vòng động và vòng tĩnh bằng carbon, silicon carbide, tungsten carbide hoặc ceramic.
- Gioăng đàn hồi: O-ring, gioăng chữ V, gioăng nêm bằng NBR, EPDM, FKM, FFKM hoặc PTFE.
- Lò xo và ống xếp: tạo lực ép giữa hai mặt phớt, bằng thép không gỉ hoặc hợp kim chịu ăn mòn.
- Chi tiết kim loại: ống bọc trục, vòng đệm, bu lông, nắp phớt và thân phớt.
## Vai trò của từng chi tiết
Cặp mặt phớt tạo màng chất lỏng làm kín chính. Gioăng làm kín các khe hở phụ giữa phớt với trục và thân bơm. Lò xo hoặc ống xếp giữ lực ép ổn định khi trục dịch chuyển hoặc mặt phớt mòn. Chỉ một chi tiết không phù hợp cũng đủ làm cả bộ phớt hỏng sớm.
## Yêu cầu về gia công
Mặt phớt cần độ phẳng rất cao, thường đo bằng vài vạch sáng, và độ nhám bề mặt đồng đều. Gioăng cần đúng kích thước, độ cứng và vật liệu. Dung sai của các chi tiết kim loại ảnh hưởng đến độ đồng tâm và độ ổn định khi quay.
## Khi nào cần thay linh kiện
- Mặt phớt bị mòn, nứt, trầy xước hoặc xuất hiện vết cháy.
- Gioăng cứng, nứt, phồng hoặc mất đàn hồi.
- Lò xo hoặc ống xếp mỏi, gãy hoặc bị ăn mòn.
- Sau mỗi lần tháo kiểm tra theo khuyến cáo của nhà sản xuất.
## Cách chọn linh kiện thay thế
Đối chiếu mã phớt, kích thước và vật liệu gốc với bản vẽ. Chọn vật liệu theo môi chất, nhiệt độ và áp suất, không chỉ theo kích thước. Với phớt quan trọng, nên dùng linh kiện của nhà sản xuất hoặc linh kiện có chứng nhận chất lượng rõ ràng.
## Ứng dụng
Bảo trì và sửa chữa phớt tại nhà máy, xưởng cơ khí và các đơn vị dịch vụ bơm.
## Tư vấn
SNS-VN hỗ trợ tư vấn và cung cấp linh kiện làm kín theo mã phớt và điều kiện vận hành. Hãy liên hệ và gửi mã phớt hoặc hình ảnh để được báo giá.`],
['seal-manufacturing-system',`Hệ thống sản xuất phớt (seal manufacturing system) gồm thiết bị và quy trình dùng để gia công, lắp ráp và kiểm tra các chi tiết phớt với độ chính xác cao. Đây là giải pháp dành cho xưởng sửa chữa và nhà sản xuất muốn chủ động chế tạo hoặc phục hồi linh kiện làm kín.
## Vì sao cần độ chính xác cao
Mặt phớt làm kín bằng một màng chất lỏng hoặc khí chỉ dày vài micromet, nên sai số về độ phẳng, độ nhám và độ vuông góc đều ảnh hưởng đến hiệu quả làm kín. Quy trình sản xuất vì thế phải có thiết bị chính xác và kiểm soát chất lượng chặt chẽ.
## Các công đoạn thường có
- Gia công thô và tinh các chi tiết kim loại trên máy tiện CNC.
- Gia công vòng mặt phớt bằng vật liệu cứng bằng mài và đánh bóng.
- Lắp ráp bộ phớt dạng cartridge theo quy trình.
- Kiểm tra kích thước, độ phẳng và thử kín trước khi xuất xưởng.
## Thiết bị liên quan
Máy tiện và trung tâm gia công CNC, máy mài, máy đánh bóng mặt phớt, dụng cụ đo độ phẳng và độ nhám, cùng bàn thử áp suất và thử rò rỉ. Cấu hình cụ thể phụ thuộc vào loại phớt và sản lượng.
## Lợi ích
- Chủ động chế tạo và phục hồi linh kiện, rút ngắn thời gian giao hàng.
- Kiểm soát chất lượng ổn định ở từng công đoạn.
- Giảm chi phí so với phụ thuộc hoàn toàn vào nhập khẩu.
- Có thể mở rộng năng lực khi nhu cầu tăng.
## Những điều cần cân nhắc
Cần nhân lực kỹ thuật được đào tạo, vật liệu đạt chất lượng và quy trình kiểm tra rõ ràng. Với phớt cho ứng dụng nguy hiểm, nên đối chiếu yêu cầu của tiêu chuẩn và khách hàng trước khi tự sản xuất.
## Đối tượng phù hợp
Xưởng cơ khí chính xác, đơn vị sửa chữa bơm, nhà sản xuất phớt và các nhà máy muốn xây dựng năng lực bảo trì nội bộ.
## Tư vấn
SNS-VN hỗ trợ tư vấn cấu hình thiết bị và quy trình theo loại phớt và sản lượng. Hãy liên hệ để được báo giá.`]
];
const PD4=[
['engineered-seals',`Phớt thiết kế theo yêu cầu (engineered seals) được phát triển riêng cho những điều kiện đặc biệt mà phớt tiêu chuẩn khó đáp ứng như tốc độ, áp suất hoặc nhiệt độ rất cao, môi chất đặc thù hoặc không gian lắp đặt hạn chế.
## Khi nào cần phớt thiết kế riêng
Phớt tiêu chuẩn được tối ưu cho phần lớn ứng dụng thông thường. Khi thiết bị nằm ngoài dải đó, hoặc phớt tiêu chuẩn hỏng lặp lại nhiều lần, thiết kế riêng sẽ hiệu quả hơn về lâu dài.
## Quy trình thiết kế
- Thu thập thông số vận hành: môi chất, áp suất, nhiệt độ, tốc độ, kích thước trục và buồng phớt.
- Phân tích điều kiện làm việc và các rủi ro như bay hơi, kết tinh, hạt rắn.
- Đề xuất cấu hình, vật liệu và hệ thống phụ trợ phù hợp.
- Chế tạo mẫu, kiểm tra kích thước và thử nghiệm khi cần.
- Lắp đặt, theo dõi vận hành và hiệu chỉnh.
## Các điều kiện đặc biệt thường gặp
- Tốc độ chu vi lớn gây lực ly tâm và nhiệt sinh ra tại mặt phớt.
- Áp suất rất cao làm biến dạng mặt phớt.
- Nhiệt độ rất cao hoặc rất thấp, ví dụ khí hóa lỏng.
- Môi chất ăn mòn mạnh, nhiều hạt rắn hoặc dễ kết tinh.
- Buồng phớt nhỏ hoặc không theo kích thước tiêu chuẩn.
## Phân tích và thử nghiệm
Thiết kế riêng thường dựa trên tính toán biến dạng và nhiệt của mặt phớt, phân tích dòng chảy quanh phớt và kiểm tra thực nghiệm. Việc này giúp dự đoán sớm nguy cơ rò rỉ, quá nhiệt hoặc mài mòn.
## Cải tiến phớt đang gặp sự cố
Nếu một phớt hỏng lặp lại, cần phân tích nguyên nhân gốc trước, sau đó điều chỉnh vật liệu, hình học mặt phớt, hệ thống xả hoặc làm mát, thay vì chỉ thay phớt giống cũ.
## Lợi ích
- Làm kín đáng tin cậy trong điều kiện khắc nghiệt.
- Giảm dừng máy và chi phí bảo trì lâu dài.
- Phù hợp với thiết bị đặc thù hoặc cải tạo.
## Lưu ý
Phớt thiết kế riêng thường cần thời gian chế tạo dài hơn và chi phí ban đầu cao hơn. Hãy cung cấp thông tin đầy đủ để rút ngắn thời gian thiết kế.
## Tư vấn
SNS-VN hỗ trợ khảo sát và tư vấn phớt thiết kế theo yêu cầu cho thiết bị quay đặc thù trong dầu khí, hóa dầu và năng lượng. Hãy liên hệ để được hỗ trợ.`],
['rotary-jet-pumps',`Bơm phun tia quay (rotary jet pump, còn gọi bơm ống pitot) là loại bơm có vỏ quay kết hợp ống pitot đứng yên, phù hợp với lưu lượng nhỏ nhưng cột áp cao. Cấu tạo gọn và ít chi tiết chuyển động giúp bơm được dùng trong nhiều dịch vụ mà bơm ly tâm nhiều tầng khó đáp ứng kinh tế.
## Nguyên lý hoạt động
Chất lỏng đi vào vỏ quay và quay cùng vỏ, tạo thành một vòng chất lỏng chịu lực ly tâm nên có áp suất cao ở vùng ngoài. Ống pitot đứng yên đặt trong vòng chất lỏng này thu lại áp suất và dẫn chất lỏng ra cửa xả. Cột áp cao đạt được nhờ chỉ một tầng quay thay vì nhiều tầng cánh.
## Đặc điểm nổi bật
- Cột áp cao với lưu lượng nhỏ.
- Cấu tạo gọn, ít chi tiết quay, bảo trì tương đối đơn giản.
- Hoạt động ổn định ở lưu lượng thấp mà bơm ly tâm dễ gặp vấn đề.
- Có thể xử lý chất lỏng có độ nhớt hoặc hạt nhỏ tốt hơn một số loại bơm khác.
## Phớt cho bơm phun tia quay
Theo nhiều nhà sản xuất, ở loại bơm này phớt thường chịu áp suất hút thấp hơn nhiều so với áp suất đẩy, nên điều kiện làm kín dễ hơn bơm nhiều tầng. Vẫn cần chọn phớt theo môi chất, nhiệt độ và tốc độ quay, và kiểm tra các sơ đồ xả, làm mát phù hợp.
## Ứng dụng điển hình
- Cấp nước nồi hơi và nước ngưng.
- Hệ thống thẩm thấu ngược và xử lý nước.
- Dịch vụ hóa chất cần cột áp cao, lưu lượng thấp.
- Rửa áp lực và các hệ thống cấp liệu.
## So sánh với bơm ly tâm
Ở lưu lượng rất nhỏ và cột áp cao, bơm phun tia quay thường gọn và ít tầng hơn. Ở lưu lượng lớn, bơm ly tâm thường đạt hiệu suất cao hơn, nên cần so sánh theo điểm vận hành thực tế.
## Bảo trì
Theo dõi rung động, nhiệt độ và rò rỉ phớt, kiểm tra độ mòn của ống pitot và vỏ quay theo chu kỳ và giữ chất lỏng sạch.
## Tư vấn
SNS-VN hỗ trợ tư vấn lựa chọn bơm phun tia quay và phớt theo điểm vận hành của bạn. Hãy liên hệ để được báo giá.`],
['materials',`Vật liệu là yếu tố quyết định phớt chịu được mài mòn, ăn mòn và nhiệt độ đến mức nào. Bài viết này giới thiệu các nhóm vật liệu chính dùng trong phớt cơ khí để bạn hiểu rộng hơn khi đọc thông số kỹ thuật và chọn phớt.
## Vì sao vật liệu quan trọng
Một bộ phớt gồm nhiều chi tiết làm từ các vật liệu khác nhau, mỗi chi tiết chịu một kiểu tải khác nhau. Chỉ cần một vật liệu không tương thích với môi chất hoặc nhiệt độ là cả bộ phớt có thể hỏng sớm, dù thiết kế rất tốt.
## Carbon graphite
Là vật liệu mềm, tự bôi trơn, chịu được chạy khô trong thời gian ngắn và ít làm hỏng mặt đối tiếp, nên thường dùng làm mặt mềm. Carbon được tẩm nhựa hoặc kim loại như antimon để tăng độ bền, độ kín và khả năng chống mòn. Hạn chế là khó chịu các chất oxy hóa mạnh và có thể phồng hoặc nứt nếu tẩm không phù hợp.
## Silicon carbide và gốm kỹ thuật
Silicon carbide (SiC) rất cứng, chịu mài mòn, dẫn nhiệt tốt và chịu được hầu hết hóa chất. Loại liên kết phản ứng chứa silicon tự do nên giá thấp hơn nhưng kém bền với kiềm mạnh, loại thiêu kết chịu hóa chất tốt hơn. Gốm alumina rẻ hơn, hợp với nước và hóa chất nhẹ nhưng kém chịu sốc nhiệt. Silicon nitride cũng được dùng khi cần độ bền va đập cao.
## Tungsten carbide
Hợp kim cứng gồm hạt carbide liên kết bằng coban hoặc niken. Rất bền va đập và chịu tải nặng, phù hợp với môi chất có hạt rắn và áp suất cao. Loại dùng chất liên kết niken chịu ăn mòn tốt hơn loại dùng coban.
## Lớp phủ bề mặt
Lớp phủ kim cương hoặc DLC giảm ma sát và tăng khả năng chịu chạy khô, còn các lớp phủ cứng như chrome oxide hoặc stellite tăng khả năng chống mòn cho ống bọc trục và chi tiết kim loại.
## Elastomer làm gioăng
Phần lớn gioăng phụ là elastomer, mỗi loại hợp với một nhóm môi chất và dải nhiệt độ gần đúng (thay đổi theo từng công thức):
- NBR và HNBR: dầu khoáng, nhiên liệu, nước, từ khoảng -30 đến 120 độ C, HNBR cao hơn.
- EPDM: nước, hơi nước, kiềm, axit loãng, không dùng với dầu khoáng.
- FKM: dầu, nhiên liệu, nhiều hóa chất, đến khoảng 200 độ C.
- FFKM: chịu gần như mọi hóa chất và nhiệt độ rất cao, giá cao.
- Silicone: dải nhiệt rộng, dùng trong thực phẩm và dược phẩm, kém chịu mài mòn.
## Polymer kỹ thuật
PTFE trơ với hầu hết hóa chất và chịu nhiệt khoảng 260 độ C, thường được độn thủy tinh, carbon hoặc graphite để giảm biến dạng. PEEK có độ bền cơ học cao, dùng cho vòng đỡ và chi tiết chịu tải.
## Kim loại
Thép không gỉ 316 và 316L dùng cho đa số ứng dụng, duplex cho môi trường clorua như nước biển. Hợp kim niken như Alloy 20, Hastelloy hoặc Inconel dùng cho axit mạnh và nhiệt độ cao, titan cho các môi trường ăn mòn đặc biệt.
## Các khái niệm cần hiểu
Độ cứng quyết định khả năng chống mòn, độ dẫn nhiệt giúp tản nhiệt tại mặt phớt, hệ số giãn nở ảnh hưởng đến biến dạng khi nhiệt độ thay đổi, còn giới hạn PV (áp suất nhân tốc độ trượt) cho biết tải mà cặp mặt phớt chịu được. Tính tương thích hóa học cần tra theo bảng của nhà sản xuất.
## Cặp vật liệu phổ biến
- SiC với carbon: phổ biến nhất, dùng cho nước, dầu và hóa chất.
- SiC với SiC: môi chất có hạt rắn, nhưng kém chịu chạy khô.
- Tungsten carbide với carbon hoặc SiC: áp suất cao, tải nặng.
## Gợi ý theo môi chất
- Nước và nước thải: SiC hoặc ceramic với carbon, gioăng EPDM.
- Dầu và hydrocarbon: SiC với carbon, gioăng FKM.
- Axit, kiềm và dung môi: SiC thiêu kết, gioăng FFKM hoặc PTFE.
- Môi chất có hạt rắn: hai mặt cứng, thêm dòng xả sạch.
## Sai lầm thường gặp
Chọn vật liệu chỉ theo giá, bỏ qua nồng độ và nhiệt độ thật của môi chất, quên rằng chạy khô làm hỏng các cặp mặt cứng, hoặc dùng EPDM cho môi chất chứa dầu. Hãy cung cấp đầy đủ thông tin cho SNS-VN để được tư vấn vật liệu phù hợp và báo giá.`]
];
const NX=[
['quy-trinh-lap-dat-phot-co-khi-10-buoc',`Phần lớn sự cố phớt cơ khí đến từ khâu lắp đặt chứ không phải lỗi sản xuất. Một phớt tốt nhưng lắp sai có thể hỏng chỉ sau vài giờ chạy. Bài viết này trình bày quy trình 10 bước kèm lý do của từng bước để kỹ thuật viên hiểu rõ việc mình làm.
## Chuẩn bị trước khi lắp
Đọc bản vẽ và hướng dẫn của nhà sản xuất cho đúng dòng phớt, chuẩn bị dụng cụ sạch, găng tay và chất bôi trơn tương thích. Phớt nên được giữ trong bao bì đến phút cuối để bảo vệ mặt phớt khỏi bụi và va chạm.
## 10 bước lắp đặt
- Bước 1, kiểm tra bơm: đo độ đảo trục, độ lệch tâm buồng phớt, độ rơ dọc trục và tình trạng ổ trục. Sai lệch lớn là nguyên nhân hàng đầu gây hỏng phớt.
- Bước 2, kiểm tra trục và buồng phớt: không có vết xước, bavia, gỉ hoặc rãnh mòn tại vùng gioăng trượt qua.
- Bước 3, làm sạch toàn bộ chi tiết và vùng làm việc, tránh cát, bụi và mạt kim loại.
- Bước 4, đối chiếu mã phớt, vật liệu và kích thước với bản vẽ và môi chất thực tế.
- Bước 5, kiểm tra mặt phớt bằng mắt: không nứt, mẻ, trầy. Không chạm tay trần vào bề mặt làm kín.
- Bước 6, bôi trơn gioăng bằng chất tương thích với vật liệu gioăng và môi chất, tuyệt đối không dùng dầu mỡ sai loại.
- Bước 7, lắp phớt lên trục nhẹ nhàng, không dùng búa, tránh làm gioăng bị cắt hoặc xoắn.
- Bước 8, đặt phớt đúng chiều dài lắp và siết nắp phớt đều, chéo, đúng mô-men.
- Bước 9, với phớt cartridge, chỉ tháo kẹp định vị sau khi đã siết xong và cố định trục.
- Bước 10, nối hệ thống phụ trợ, xả khí và cấp chất lỏng đầy đủ cho buồng phớt trước khi khởi động.
## Những sai sót phổ biến
- Dùng phớt không đúng vật liệu với môi chất.
- Quên xả khí, làm phớt chạy khô lúc khởi động.
- Siết nắp phớt lệch, làm mặt phớt không song song.
- Lắp trên trục đã mòn hoặc đảo vượt giới hạn.
## Kiểm tra sau khi lắp
Quay trục bằng tay để kiểm tra độ nhẹ, chạy thử, theo dõi rò rỉ, nhiệt độ và rung trong những giờ đầu. Một lượng nhỏ hơi ẩm trong thời gian chạy rà là bình thường, rò rỉ tăng dần thì cần dừng kiểm tra.
## Lưu hồ sơ
Ghi lại ngày lắp, mã phớt, số lô, các số đo trục và buồng phớt, giúp phân tích khi sự cố xảy ra. Đào tạo kỹ thuật viên lắp đặt là khoản đầu tư hiệu quả. Liên hệ SNS-VN nếu cần hướng dẫn kỹ thuật.
## Nguồn tham khảo
Tổng hợp từ thực hành kỹ thuật phổ biến trong lắp đặt phớt cơ khí.`],
['silicon-carbide-thieu-ket-va-lien-ket-phan-ung',`Silicon carbide (SiC) là vật liệu mặt phớt phổ biến nhờ độ cứng cao, chịu mài mòn, dẫn nhiệt tốt và bền hóa học. Tiêu chuẩn API 682 bản thứ tư chấp nhận cả hai loại SiC làm vật liệu mặt phớt mặc định, nhưng hai loại này khác nhau ở cách chế tạo, cấu trúc và khả năng chịu môi chất.
## Cách chế tạo SiC liên kết phản ứng (RBSiC)
Hạt SiC trộn với carbon được tạo hình, sau đó silicon nóng chảy thấm vào các khe rỗng và phản ứng với carbon tạo thêm SiC. Kết quả là một vật liệu đặc, gần như không còn lỗ rỗng nhưng vẫn chứa một lượng silicon tự do liên kết giữa các hạt.
## Cách chế tạo SiC thiêu kết (SSiC)
Bột SiC mịn trộn với chất trợ thiêu kết được tạo hình rồi nung ở nhiệt độ rất cao, các hạt kết dính trực tiếp với nhau. Vật liệu thu được hầu như chỉ gồm SiC, không có silicon tự do.
## So sánh hai loại
- Chịu hóa chất: SSiC tốt hơn vì không có silicon tự do. RBSiC có thể bị kiềm đậm đặc hoặc một số axit mạnh tấn công.
- Độ cứng và chịu mài mòn: cả hai đều rất tốt, SSiC thường nhỉnh hơn.
- Chịu sốc nhiệt: SiC nói chung tốt nhờ dẫn nhiệt cao, tuy nhiên vẫn cần tránh thay đổi nhiệt độ đột ngột.
- Giá thành: RBSiC thường thấp hơn SSiC.
## Các biến thể đáng biết
Có loại SSiC chứa hạt graphite để cải thiện khả năng chịu chạy khô thoáng qua, và loại SiC có lỗ rỗng kiểm soát giúp giữ chất lỏng tại mặt phớt, giảm ma sát. Mỗi loại có ưu nhược riêng nên cần chọn theo dịch vụ.
## Hạn chế chung của SiC
SiC là vật liệu giòn nên dễ nứt khi va đập hoặc kẹp không đều. Khi ghép hai mặt SiC với nhau, phớt kém chịu chạy khô hơn so với ghép SiC với carbon.
## Cách chọn
- Môi chất ăn mòn mạnh hoặc pH cực đoan: ưu tiên SSiC.
- Nước, dầu và hydrocarbon thông thường: RBSiC thường đáp ứng và tiết kiệm hơn.
- Có hạt rắn mài mòn: dùng cặp hai mặt cứng nhưng đảm bảo bôi trơn liên tục.
## Lưu ý
Luôn kiểm tra bảng tương thích hóa học của nhà sản xuất cho từng môi chất và nồng độ. Liên hệ SNS-VN để được tư vấn chọn vật liệu.
## Nguồn tham khảo
Pumps and Systems, tổng hợp kiến thức vật liệu kỹ thuật phổ biến.`],
['phot-phu-kim-cuong-loi-ich-va-luu-y',`Mặt phớt phủ kim cương là công nghệ đưa một lớp kim cương rất mỏng lên bề mặt nền, thường là silicon carbide, để tăng độ cứng và giảm ma sát. EagleBurgmann thương mại hóa công nghệ này với tên DiamondFace, còn Advanced Diamond Technologies từng giới thiệu các bề mặt kim cương tối ưu cho điều kiện chạy khô.
## Cách tạo lớp phủ
Lớp kim cương thường được lắng đọng từ pha khí lên bề mặt mặt phớt đã chuẩn bị, tạo thành lớp phủ rất mỏng, cỡ vài micromet. Chất lượng bám dính giữa lớp phủ và nền quyết định độ bền của cả mặt phớt.
## Vì sao được quan tâm
Chạy khô, mất màng chất lỏng và môi chất chứa hạt rắn là các nguyên nhân phổ biến làm hỏng phớt. Kim cương có độ cứng rất cao và hệ số ma sát thấp, nên về nguyên lý giúp mặt phớt chịu mài mòn tốt hơn và sinh ít nhiệt hơn khi màng chất lỏng bị mất.
## Những ứng dụng thường được nhắc đến
- Bơm làm việc với môi chất có hạt rắn hoặc huyền phù.
- Các dịch vụ dễ bị chạy khô thoáng qua khi khởi động hoặc mất mồi.
- Chất lỏng kém bôi trơn như nước tinh khiết, khí hóa lỏng.
## Lưu ý từ giới chuyên môn
Tạp chí Hydrocarbon Processing từng đăng bài nhắc người mua thận trọng khi xem lớp phủ kim cương là lời giải duy nhất cho chạy khô. Cần xem xét độ bám dính và độ dày lớp phủ, quy trình kiểm soát chất lượng, điều kiện thử nghiệm độc lập, khả năng tương thích với môi chất và nhiệt độ, và chi phí so với lợi ích.
## Những câu hỏi nên hỏi nhà cung cấp
- Lớp phủ dùng trên nền vật liệu nào và dày bao nhiêu?
- Có dữ liệu thử nghiệm chạy khô và thử hạt mài mòn trong điều kiện gần thực tế không?
- Giới hạn về nhiệt độ, môi chất và áp suất là gì?
- Có thể sửa chữa hoặc làm mới lớp phủ không?
## Gợi ý lựa chọn
So sánh với silicon carbide thiêu kết, SiC chứa graphite và các giải pháp chống chạy khô khác. Xét tổng chi phí vòng đời thay vì chỉ giá mua ban đầu. Liên hệ SNS-VN để được tư vấn.
## Nguồn tham khảo
EagleBurgmann, Pumps and Systems, Hydrocarbon Processing, Compound Semiconductor. Bài viết do SNS-VN tổng hợp và diễn giải lại; tên thương hiệu thuộc về chủ sở hữu.`],
['so-do-phu-tro-api-682-piping-plan',`Phớt cơ khí hiếm khi hoạt động riêng lẻ. Hệ thống đường ống phụ trợ quyết định môi trường làm việc của phớt, và API 682 chuẩn hóa chúng thành các sơ đồ (piping plan) đánh số. Hiểu các sơ đồ này giúp bạn đọc bản vẽ và đặt yêu cầu kỹ thuật chính xác hơn.
## Vai trò của sơ đồ phụ trợ
Sơ đồ phụ trợ giúp tản nhiệt tại mặt phớt, giữ áp suất đủ cao để mặt phớt không bị bay hơi, loại bỏ hạt rắn khỏi chất lỏng đến phớt, hoặc cấp chất lỏng chặn cho phớt đôi.
## Nhóm xả và tuần hoàn (phớt đơn)
- Plan 01, 02: tuần hoàn bên trong hoặc buồng phớt kín không có dòng chảy.
- Plan 11: dẫn chất lỏng từ cửa xả bơm qua lỗ tiết lưu đến phớt, đơn giản và phổ biến nhất.
- Plan 13: tuần hoàn ngược từ buồng phớt về cửa hút, hợp bơm đứng và bơm cần xả khí.
- Plan 21: như Plan 11 nhưng thêm bộ làm mát, dùng cho nhiệt độ cao.
- Plan 23: vòng bơm trong phớt tuần hoàn chất lỏng qua bộ làm mát, hợp nước nóng và môi chất nhiệt độ cao.
## Nhóm xử lý chất lỏng
- Plan 31: dùng cyclone tách hạt rắn khỏi dòng chất lỏng đưa vào phớt.
- Plan 32: cấp chất lỏng sạch từ nguồn bên ngoài, dùng khi môi chất có hạt rắn hoặc dễ bay hơi.
## Nhóm cho phớt đôi
- Plan 52: chất lỏng đệm không tăng áp trong bình chứa, cho phớt đôi không tăng áp.
- Plan 53A, 53B, 53C: chất lỏng chặn có áp, lần lượt dùng bình chứa, bình tích áp dạng màng và dạng piston.
- Plan 54: cấp chất lỏng chặn có áp từ hệ thống bên ngoài.
## Nhóm bổ sung bên ngoài phớt
Plan 61 và 62 cung cấp cổng nối cho nước hoặc hơi nước làm sạch (quench) và xả phía khí quyển của phớt. Các Plan từ 71 trở đi dành cho cấu hình có khí chặn hoặc khí đệm.
## Cách chọn sơ đồ
Cần xét độc tính, khả năng cháy nổ, nhiệt độ, hạt rắn, áp suất hơi bão hòa và yêu cầu phát thải của môi chất. Môi chất càng nguy hiểm thì càng cần cấu hình kín và có áp. Sơ đồ đơn giản hơn nếu dùng được thì luôn tiết kiệm và ít điểm hỏng hơn.
## Lưu ý
Hãy đối chiếu với bản API 682 hiện hành khi lập yêu cầu kỹ thuật. Liên hệ SNS-VN để được tư vấn.
## Nguồn tham khảo
Tổng hợp từ tiêu chuẩn API 682 và tài liệu kỹ thuật phổ biến trong ngành.`],
['phan-tich-nguyen-nhan-hong-phot-co-khi',`Thay phớt mới mà không tìm ra nguyên nhân hỏng thường dẫn đến lần hỏng tiếp theo. Phân tích nguyên nhân gốc (root cause analysis) biến mỗi sự cố thành dữ liệu để cải thiện độ tin cậy lâu dài, thay vì chỉ sửa triệu chứng.
## Bước 1: Giữ nguyên hiện trường
Trước khi tháo, chụp ảnh và ghi lại tình trạng rò rỉ, nhiệt độ, rung động và thông số vận hành. Không lau sạch mặt phớt và gioăng, vì dấu vết trên đó là bằng chứng.
## Bước 2: Thu thập thông tin vận hành
Hỏi người vận hành về các thay đổi gần đây: lưu lượng, áp suất, nhiệt độ, thay đổi môi chất, các lần khởi động hoặc dừng đột ngột, bảo trì trước đó. Nhiều sự cố liên quan đến vận hành ngoài vùng thiết kế của bơm.
## Bước 3: Kiểm tra bằng mắt
- Vết cháy xém hoặc nứt nhiệt (heat checking) ở mặt cứng: gợi ý chạy khô hoặc mất màng chất lỏng.
- Vết mài mòn không đều trên một phía: có thể do lệch trục hoặc rung động.
- Rãnh mòn sâu và cặn bám: thường do hạt rắn hoặc kết tinh môi chất.
- Gioăng cứng, nứt hoặc phồng: vật liệu gioăng không hợp nhiệt độ hoặc hóa chất.
- Carbon bị rỗ, phồng rộp: thường do hóa hơi môi chất trong lòng carbon hoặc nhiệt quá cao.
## Bước 4: Phân tích các nhóm nguyên nhân
Vận hành ngoài vùng thiết kế, lắp đặt sai, chọn vật liệu chưa phù hợp, hệ thống phụ trợ hoạt động kém, rung động do ổ trục hoặc căn chỉnh, và hiện tượng kẹt (hang-up) khi phần chuyển động không bù được dịch chuyển.
## Bước 5: Kiểm chứng giả thuyết
Đối chiếu dấu vết với dữ liệu vận hành, xem lại thông số bơm và hệ thống phụ trợ. Nếu chưa đủ chắc chắn, có thể gửi mẫu cho nhà sản xuất phân tích chuyên sâu.
## Bước 6: Hành động khắc phục
- Khắc phục nguyên nhân gốc trước khi chạy lại.
- Cập nhật quy trình lắp đặt và kiểm tra.
- Cân nhắc nâng cấp cấu hình phớt hoặc sơ đồ phụ trợ nếu sự cố lặp lại.
- Theo dõi hiệu quả sau khi thay đổi.
## Lưu ý
Ghi chép kết quả từng lần phân tích để xây dựng kho tri thức nội bộ. Liên hệ SNS-VN nếu cần hỗ trợ phân tích.
## Nguồn tham khảo
Tổng hợp từ thực hành kỹ thuật phổ biến trong bảo trì phớt cơ khí.`],
['chon-phot-don-phot-doi-phot-khi',`Một câu hỏi thường gặp khi chọn phớt cho bơm là nên dùng phớt đơn hay phớt đôi, và khi nào cần khí chặn. Câu trả lời phụ thuộc chủ yếu vào mức độ nguy hiểm của môi chất, yêu cầu phát thải, chi phí và khả năng bảo trì.
## Phớt đơn (Arrangement 1)
Phù hợp với chất lỏng không độc hại, không dễ cháy, và rò rỉ nhỏ có thể chấp nhận. Chi phí thấp, hệ thống đơn giản. Hạn chế là nếu phớt hỏng thì môi chất rò ra ngoài ngay, và rò rỉ nhỏ liên tục có thể không được chấp nhận với môi chất có yêu cầu phát thải nghiêm ngặt.
## Phớt đôi không tăng áp (Arrangement 2)
Có hai phớt với chất lỏng đệm ở giữa không tăng áp, thường theo Plan 52. Phớt ngoài làm nhiệm vụ dự phòng và rò rỉ phớt trong được thu về bình chứa. Phù hợp khi cần thêm một lớp an toàn nhưng chấp nhận một lượng nhỏ môi chất lọt vào chất lỏng đệm.
## Phớt đôi tăng áp (Arrangement 3)
Chất lỏng chặn có áp cao hơn môi chất (Plan 53 hoặc 54) nên môi chất không lọt ra ngoài mà chất lỏng chặn lọt vào quy trình với lượng rất nhỏ. Là lựa chọn cho môi chất độc hại, dễ cháy hoặc yêu cầu phát thải cực thấp, nhưng cần hệ thống phụ trợ phức tạp hơn và chất lỏng chặn tương thích với sản phẩm.
## Khí chặn và phớt chứa khí
Một số phớt dùng khí trơ làm lớp chặn thay chất lỏng, phù hợp khi muốn tránh nhiễm chất lỏng chặn vào quy trình hoặc khi cần phớt vận hành khô. Các sơ đồ khí như Plan 72, 74 và 75 thường dùng cho loại này.
## Khung quyết định theo mức nguy hiểm
- Môi chất không nguy hiểm, nước, dầu thông thường: ưu tiên phớt đơn.
- Môi chất có hại vừa, cần thêm dự phòng: phớt đôi không tăng áp.
- Môi chất độc hại, dễ cháy hoặc phát thải cực thấp: phớt đôi tăng áp.
- Khi không được phép nhiễm bẩn bằng chất lỏng chặn: phớt có khí chặn.
## Các yếu tố cần cân nhắc thêm
- Chi phí đầu tư và chi phí hệ thống phụ trợ.
- Khả năng bảo trì và nhân lực kỹ thuật.
- Quy định về an toàn và môi trường áp dụng.
- Chi phí khi xảy ra rò rỉ so với chi phí tăng cấu hình.
## Lưu ý
Phớt đôi không làm tăng độ tin cậy nếu hệ thống phụ trợ không được duy trì đúng. Hãy đối chiếu yêu cầu với API 682 và liên hệ SNS-VN để được tư vấn.
## Nguồn tham khảo
Tổng hợp từ khái niệm Arrangement trong API 682 và tài liệu kỹ thuật phổ biến.`],
['giam-sat-tinh-trang-phot-bao-tri-du-doan',`Nhiều nhà máy vẫn thay phớt theo lịch cố định hoặc chờ đến khi rò rỉ. Giám sát tình trạng cho phép phát hiện sớm hư hỏng và chỉ can thiệp khi thật sự cần, chuyển từ bảo trì bị động sang bảo trì dựa trên dữ liệu.
## Ba cách tiếp cận bảo trì
Bảo trì khắc phục sửa khi đã hỏng, dễ gây dừng máy đột xuất. Bảo trì định kỳ thay theo lịch, có thể thay quá sớm hoặc quá muộn. Bảo trì theo tình trạng và dự đoán dựa trên dữ liệu thực tế để quyết định thời điểm can thiệp.
## Những thông số thường theo dõi
- Áp suất và nhiệt độ của chất lỏng chặn hoặc đệm.
- Mức chất lỏng trong bình chứa và tốc độ hao hụt.
- Lưu lượng khí rò và chênh áp ở phớt khí khô.
- Nhiệt độ vỏ phớt và rung động của bơm.
- Dòng điện động cơ và tín hiệu âm hoặc phát xạ âm ở các hệ thống nâng cao.
## Từ dữ liệu đến cảnh báo
Cảm biến gửi tín hiệu về bộ thu thập, rồi truyền lên hệ thống điều khiển hoặc phần mềm phân tích. Khi một thông số vượt ngưỡng hoặc xu hướng thay đổi bất thường, hệ thống cảnh báo để bảo trì có kế hoạch thay vì sửa chữa khẩn cấp.
## Những dấu hiệu có thể phát hiện sớm
- Mức chất lỏng chặn giảm dần: phớt trong hoặc ngoài đang rò.
- Nhiệt độ mặt phớt tăng: mất màng bôi trơn hoặc làm mát kém.
- Lưu lượng khí rò tăng: mặt phớt khí khô đang mòn hoặc bẩn.
## Các bước triển khai
- Chọn thiết bị quan trọng và có lịch sử hỏng phớt để bắt đầu.
- Chọn cảm biến phù hợp vị trí lắp và môi trường.
- Thu thập dữ liệu nền khi thiết bị hoạt động bình thường để đặt ngưỡng.
- Tích hợp cảnh báo vào hệ thống điều khiển và đào tạo người vận hành.
## Lợi ích và lưu ý
Giảm dừng máy ngoài kế hoạch, kéo dài tuổi thọ phớt nhờ can thiệp đúng thời điểm và có dữ liệu để phân tích khi sự cố xảy ra. Ngưỡng đặt quá chặt sẽ gây báo động giả, quá lỏng sẽ bỏ lỡ cảnh báo. Liên hệ SNS-VN để được tư vấn giải pháp giám sát.
## Nguồn tham khảo
Tổng hợp từ thực hành kỹ thuật phổ biến về giám sát tình trạng thiết bị quay.`]
];
const NY=[
['flowserve-aquapac-ampliflow-t-boost',`Flowserve công bố hai giải pháp cho máy nén: phớt Aquapac bôi trơn bằng nước cho máy nén trục vít không dầu phục vụ hydro xanh, và bộ tăng áp khí làm kín Ampliflow T-Boost cho phớt khí khô. Thông tin dưới đây dựa trên nội dung hãng đăng công khai, kèm phần bối cảnh kỹ thuật do SNS-VN tổng hợp.
## Vì sao hydro cần máy nén không dầu
Hydro dùng cho pin nhiên liệu, điện tử hoặc lưu trữ năng lượng đòi hỏi độ tinh khiết rất cao. Chỉ cần một lượng dầu bôi trơn lọt vào khí cũng có thể làm nhiễm bẩn sản phẩm. Vì vậy máy nén trục vít không dầu và các phớt không dùng dầu được quan tâm.
## Aquapac: phớt bôi trơn bằng nước
Theo hãng, đây là phớt cơ khí bôi trơn bằng nước đầu tiên cho máy nén trục vít không dầu. Giải pháp dùng nước siêu tinh khiết thay cho dầu hoặc khí chặn, nhờ đó giữ được độ tinh khiết của hydro và hướng tới nén hydro không phát thải.
## Ampliflow T-Boost: bảo đảm nguồn khí làm kín
Phớt khí khô cần khí cấp sạch và có áp suất cao hơn buồng phớt. Lúc khởi động hoặc dừng máy, chênh áp tự nhiên có thể không đủ, khi đó cần bộ tăng áp. Theo hãng, T-Boost được bịt kín hoàn toàn để không rò khí, có vỏ bọc triệt dòng điện xoáy và giảm tải nhiệt nên không cần làm mát thêm.
## Ý nghĩa với người dùng
- Hydro đòi hỏi độ tinh khiết cao và rò rỉ cực thấp.
- Khí làm kín đáng tin cậy là điều kiện để phớt khí khô hoạt động tốt.
- Xu hướng chung của ngành là loại bỏ dầu và khí thải khỏi hệ thống làm kín.
## Câu hỏi nên hỏi nhà cung cấp
- Phạm vi áp suất, nhiệt độ và tốc độ được thử nghiệm với hydro là bao nhiêu?
- Chất lượng nước hoặc khí cấp cần đạt tiêu chuẩn nào?
- Có dữ liệu vận hành thực tế và tuổi thọ kỳ vọng không?
- Hệ thống giám sát và bảo trì cần những gì?
## Nguồn tham khảo
Nội dung công bố của Flowserve trên mạng xã hội. Bài viết do SNS-VN tổng hợp và diễn giải lại; tên thương hiệu thuộc về chủ sở hữu.`],
['ranh-mat-phot-khi-kho-t-groove-apg',`Với phớt không tiếp xúc, hình dạng bề mặt làm kín quyết định khả năng tạo màng khí hoặc màng chất lỏng ổn định. Bài viết tổng hợp một số công nghệ bề mặt do Flowserve công bố, kèm phần giải thích nguyên lý do SNS-VN bổ sung.
## Nguyên lý nâng thủy động
Khi mặt phớt có rãnh hoặc hình dạng đặc biệt quay, khí hoặc chất lỏng bị cuốn vào khe hở và tạo áp suất đẩy hai mặt tách nhau. Độ dày màng tự cân bằng: màng mỏng đi thì áp suất tăng lên đẩy mặt ra, màng dày lên thì áp suất giảm. Nhờ vậy phớt giữ được khe hở rất nhỏ mà không chạm nhau.
## Rãnh trên mặt phớt khí khô
Phớt khí khô Gaspac dùng một trong hai mẫu rãnh: T-Groove hai chiều hoặc Advanced Pattern Groove (APG). Theo hãng, cả hai tạo màng khí có độ cứng và khả năng giảm chấn cao, giữ màng khí ổn định ở tốc độ chậm lẫn tốc độ cao đến 250 mét mỗi giây. Rãnh hai chiều làm việc được khi trục quay theo cả hai hướng, còn rãnh một chiều thường tối ưu cho một chiều quay.
## Mặt gợn sóng cho phớt bơm
Phớt QBQ LZ dùng công nghệ Precision Face Topography, mặt phớt gợn sóng được cấp bằng sáng chế, nhằm giảm mạnh rò rỉ khuếch tán trong dịch vụ hydrocarbon nhẹ.
## Phớt rào chắn khí
Phớt GX-200 dùng mẫu rãnh APG kết hợp ống xếp kim loại, tạo lực nâng thủy tĩnh và thủy động để mặt phớt không tiếp xúc. Hãng cho biết phớt đạt phát thải sản phẩm bằng không, kể cả khi chạy khô, và lắp được vào buồng phớt tiêu chuẩn mà không cần sửa bơm.
## Điều cần nhớ
- Hình dạng mặt phớt ảnh hưởng trực tiếp đến phát thải và tuổi thọ.
- Mỗi mẫu rãnh phù hợp với dải tốc độ, áp suất và môi chất khác nhau.
- Chất lượng gia công rãnh ở cấp micromet quyết định hiệu quả.
- Cần xác nhận thông số thực tế với nhà cung cấp.
## Nguồn tham khảo
Tài liệu sản phẩm của Flowserve, AIChE. Bài viết do SNS-VN tổng hợp và diễn giải lại; tên thương hiệu thuộc về chủ sở hữu.`],
['cac-hang-phot-co-khi-lon-quy-mo-mang-luoi',`Thị trường phớt cơ khí toàn cầu có một số nhà cung cấp lớn với mạng lưới sản xuất và dịch vụ rộng. Biết quy mô của họ giúp người dùng đánh giá khả năng hỗ trợ kỹ thuật tại địa phương, nhưng quy mô chỉ là một tiêu chí trong nhiều tiêu chí.
## Thông tin do các hãng công bố
- John Crane: mạng lưới hơn 200 cơ sở gồm sản xuất, bán hàng và dịch vụ, cùng 13 trung tâm dịch vụ turbo tại hơn 50 quốc gia.
- EagleBurgmann (tập đoàn Freudenberg): khoảng 250 địa điểm và 90 trung tâm dịch vụ trên thế giới.
- AESSEAL: thành lập năm 1979, theo tài liệu giới thiệu có hơn 1.750 nhân viên và phục vụ khách hàng tại 230 địa điểm ở 104 quốc gia.
- Flowserve: báo cáo năm 2023 nêu 35 cơ sở sản xuất, 131 trung tâm đáp ứng nhanh và khoảng 193 mẫu phớt cơ khí cùng hệ thống phớt.
## Vì sao mạng lưới dịch vụ quan trọng
Phớt thường hỏng vào lúc bất tiện nhất. Nhà cung cấp có kho phụ tùng, trung tâm sửa chữa và kỹ sư gần nhà máy giúp rút ngắn thời gian dừng máy. Với thiết bị quan trọng, thời gian phản hồi đôi khi quan trọng hơn chênh lệch giá mua.
## Các tiêu chí đánh giá nhà cung cấp phớt
- Khả năng hỗ trợ kỹ thuật và dịch vụ tại khu vực của bạn.
- Mức độ sẵn có của phụ tùng và thời gian giao hàng.
- Tuân thủ các tiêu chuẩn như API 682 và khả năng thử nghiệm.
- Kinh nghiệm với môi chất và ngành của bạn.
- Chương trình đào tạo, phân tích sự cố và tài liệu kỹ thuật.
## Lưu ý khi đọc số liệu quy mô
Các con số đến từ chính hãng và thời điểm công bố khác nhau, không dùng để xếp hạng trực tiếp. Hãy xác nhận thông tin hiện hành với từng nhà cung cấp.
## Nguồn tham khảo
Website và tài liệu giới thiệu của các hãng, báo cáo thường niên Flowserve 2023, PR Newswire. Bài viết do SNS-VN tổng hợp; tên thương hiệu thuộc về chủ sở hữu.`],
['john-crane-50-nam-phot-khi-kho',`Tháng 1/2026, John Crane, doanh nghiệp thuộc Smiths Group plc, thông báo kỷ niệm 50 năm kể từ bước đột phá làm thay đổi cách làm kín máy nén khí. Cột mốc này cho thấy vì sao phớt khí khô đã trở thành lựa chọn phổ biến cho máy nén ly tâm trong dầu khí và hóa dầu.
## Điều gì làm phớt khí khô khác biệt
Thay vì dùng dầu làm kín như hệ thống truyền thống, phớt khí khô dùng một màng khí cực mỏng giữa hai mặt phớt. Các rãnh xoắn trên mặt quay tạo lực nâng nên hai mặt không chạm nhau khi máy chạy.
## Cấu tạo cơ bản
Phớt gồm vòng quay có rãnh, vòng tĩnh, lò xo ép hai vòng lại khi máy dừng và các gioăng phụ. Nhiều máy dùng cấu hình tandem gồm phớt chính và phớt dự phòng, cùng phớt ngăn cách bảo vệ ổ trục.
- Ma sát thấp, ít mài mòn.
- Lượng rò rỉ nhỏ và dễ kiểm soát.
- Không cần hệ thống dầu làm kín phức tạp.
## Vì sao cột mốc đáng chú ý
Việc một công nghệ làm kín tiếp tục được cải tiến suốt nửa thế kỷ cho thấy nhu cầu về độ tin cậy và giảm phát thải luôn hiện hữu. Các cải tiến sau này tập trung vào hình dạng rãnh, vật liệu mặt phớt, hệ thống giám sát và khả năng chịu điều kiện khắc nghiệt hơn.
## Ý nghĩa với người dùng
Khi nâng cấp máy nén cũ từ phớt dầu sang phớt khí khô, cần đánh giá kỹ chất lượng khí cấp, hệ thống hỗ trợ, không gian lắp đặt và điều kiện vận hành. Phớt khí khô không phải giải pháp cho mọi máy nén, nhưng với máy nén ly tâm áp suất cao thì thường là lựa chọn ưu tiên.
## Nguồn tham khảo
World Pipelines (22/01/2026). Bài viết do SNS-VN tổng hợp và diễn giải lại; tên thương hiệu thuộc về chủ sở hữu.`],
['john-crane-type-8628vl-duong-ong-ethane',`John Crane giới thiệu phớt cơ khí Type 8628VL dành cho các đường ống dẫn ethane và ethylene, nơi áp suất và nhiệt độ thay đổi liên tục trong quá trình vận chuyển. Bài viết nêu thông tin hãng công bố và bối cảnh kỹ thuật để dễ hiểu hơn.
## Thách thức của đường ống ethane
Lưu chất trong đường ống có thể chuyển pha giữa lỏng, hơi và trạng thái siêu tới hạn. Khi áp suất giảm hoặc nhiệt độ tăng, lưu chất có thể bốc hơi ngay tại mặt phớt, làm màng làm kín mất ổn định và thường gây hỏng các phớt thông thường.
## Vì sao chuyển pha gây khó
Phớt tiếp xúc hoặc phớt lai dựa vào màng chất lỏng để bôi trơn. Khi chất lỏng bốc hơi, màng mỏng đi hoặc biến mất, mặt phớt tiếp xúc khô và nóng lên nhanh. Phớt không tiếp xúc dùng rãnh tạo lực nâng nên ít phụ thuộc vào pha của lưu chất hơn.
## Giải pháp của Type 8628VL
Theo nhà sản xuất, phớt dùng công nghệ rãnh xoắn không tiếp xúc với hai cặp mặt phớt bố trí kiểu tandem. Giám đốc công nghệ của hãng nhấn mạnh rằng, khác với phớt lai hoặc phớt tiếp xúc, thiết kế này giữ được trạng thái không tiếp xúc ngay cả khi lưu chất đổi pha nhanh. Hãng cho biết giải pháp giúp tăng độ tin cậy, hiệu quả vận hành và khả năng tuân thủ quy định môi trường.
## Bài học cho người dùng
- Với lưu chất dễ đổi pha, nên ưu tiên cấu hình không tiếp xúc.
- Cần đánh giá toàn bộ dải áp suất và nhiệt độ vận hành, không chỉ điểm thiết kế.
- Hệ thống phụ trợ và giám sát phải đi kèm phớt để bảo đảm hiệu quả.
- Cần tính đến các chế độ khởi động, dừng máy và xả áp.
## Nguồn tham khảo
The Machine Maker, PR Newswire. Bài viết do SNS-VN tổng hợp và diễn giải lại; tên thương hiệu thuộc về chủ sở hữu.`],
['john-crane-type-93ax-phot-ngan-cach',`Tháng 6/2025, John Crane công bố phớt ngăn cách đồng trục Type 93AX, giải pháp làm kín khí khô thế hệ mới nhằm giảm phát thải, tăng độ tin cậy và hạ chi phí vận hành.
## Phớt ngăn cách dùng để làm gì
Trong hệ thống phớt khí khô, phớt ngăn cách nằm giữa phớt khí và ổ trục. Nhiệm vụ của nó là ngăn khí công nghệ rò sang khoang ổ trục và ngăn dầu bôi trơn lẫn vào phớt khí, vì chỉ một lượng dầu nhỏ cũng đủ làm bẩn mặt phớt khí.
## Các kiểu phớt ngăn cách
Kiểu mê cung đơn giản nhưng có lưu lượng rò lớn hơn. Kiểu vòng carbon phân đoạn kín hơn nhưng có tiếp xúc nhẹ. Kiểu phớt khí khô đồng trục không tiếp xúc có rò rỉ rất thấp và ít mài mòn, và Type 93AX thuộc nhóm thứ ba này.
## Điểm đáng chú ý của Type 93AX
Theo hãng, thiết kế an toàn sự cố cho phép phớt vẫn hoạt động ngay cả khi xảy ra nhiều sự cố. Phớt tương thích với dòng phớt khí khô của John Crane và được hỗ trợ bởi mạng lưới hơn 200 cơ sở sản xuất, bán hàng và dịch vụ cùng 13 trung tâm dịch vụ turbo tại hơn 50 quốc gia.
## Điều người dùng nên cân nhắc
- Đánh giá yêu cầu an toàn: khí độc hại hoặc dễ cháy cần cấu hình ngăn cách đáng tin cậy.
- Kiểm tra tính tương thích khi thay thế phớt cũ.
- Bảo đảm khí ngăn cách sạch và đúng áp suất.
- Theo dõi lưu lượng khí ngăn cách để phát hiện sớm suy giảm.
## Nguồn tham khảo
T&D India (17/06/2025), PR Newswire. Bài viết do SNS-VN tổng hợp và diễn giải lại; tên thương hiệu thuộc về chủ sở hữu.`],
['aesseal-bai-hoc-thay-phot-giam-chi-phi',`AESSEAL công bố nhiều trường hợp nâng cấp phớt cho thấy việc chọn đúng cấu hình có thể giảm đáng kể chi phí bảo trì. Đây là số liệu do nhà sản xuất công bố, kết quả thực tế sẽ khác nhau tùy điều kiện từng nhà máy.
## Một số trường hợp được công bố
- Một công ty hóa dầu loại bỏ sự cố phớt và tiết kiệm hơn 14.000 bảng Anh cho mỗi bơm sau khi dùng phớt đơn CAPI A.
- Nhà máy đường Tongaat Hulett dùng phớt cartridge Convertor II và vận hành liên tục 17 năm không phải thay.
- Nhà máy polyethylene dùng phớt MagTecta cho quạt thổi, tăng độ tin cậy gấp bốn lần và tiết kiệm 144.000 euro chi phí bảo trì trong hơn 30 tháng.
- Một nhà máy lọc dầu ở Canada dùng phớt đẩy API đơn và vận hành ổn định 38 tháng, tiết kiệm hơn 300.000 đô la Canada.
## Tổng chi phí sở hữu quan trọng hơn giá mua
Chi phí của một phớt gồm giá mua, nhân công thay thế, thời gian dừng máy, sản phẩm thất thoát, nước làm mát và chi phí xử lý môi trường. Phớt rẻ hỏng nhiều lần thường đắt hơn phớt tốt hơn dùng lâu.
## Rút ra điều gì
Phần lớn khoản tiết kiệm đến từ việc tìm đúng nguyên nhân hỏng, chọn đúng loại phớt cho môi chất và điều kiện vận hành, rồi lắp đặt đúng quy trình. Phớt cartridge giúp giảm sai sót khi lắp, còn chọn cấu hình đơn giản hơn khi điều kiện cho phép giúp giảm chi phí và hệ thống phụ trợ.
## Cách tự tính hiệu quả nâng cấp
- Thống kê số lần thay phớt và chi phí mỗi lần trong vài năm.
- Cộng chi phí dừng máy và thất thoát sản phẩm.
- So với chi phí phớt mới và thời gian hoàn vốn.
## Nguồn tham khảo
Mục tin tức của AESSEAL. Bài viết do SNS-VN tổng hợp và diễn giải lại; tên thương hiệu thuộc về chủ sở hữu.`],
['cach-chon-phot-co-khi-cho-bom',`Chọn đúng phớt cơ khí cho bơm giúp giảm rò rỉ, tăng tuổi thọ thiết bị và tiết kiệm chi phí bảo trì. Chọn sai có thể khiến phớt hỏng chỉ sau vài ngày. Trước khi đặt hàng, bạn nên xem xét năm yếu tố sau.
## Yếu tố 1: Môi chất
Cần biết tên và nồng độ môi chất, tính ăn mòn, độc hại, dễ cháy, độ nhớt, khả năng kết tinh và hàm lượng hạt rắn. Môi chất quyết định vật liệu mặt phớt, gioăng, kim loại và cả cấu hình phớt đơn hay đôi. Môi chất nguy hiểm hơn đòi hỏi cấu hình kín hơn.
## Yếu tố 2: Nhiệt độ và áp suất
Cần nắm nhiệt độ và áp suất tại buồng phớt, không chỉ ở đường ống. Nhiệt độ cao làm giới hạn vật liệu gioăng và dễ gây bay hơi tại mặt phớt, cần làm mát hoặc dùng phớt ống xếp kim loại. Áp suất cao làm biến dạng mặt phớt và đòi hỏi phớt cân bằng.
## Yếu tố 3: Bơm, trục và tốc độ
- Kiểu bơm: ly tâm, trục đứng, nhiều tầng hay bơm đặc biệt.
- Kích thước trục và kích thước buồng phớt hiện có.
- Tốc độ quay, vì tốc độ cao làm tăng nhiệt sinh ra tại mặt phớt.
- Độ đảo trục và rung động của bơm.
## Yếu tố 4: Tiêu chuẩn và phát thải
Trong dầu khí và hóa dầu thường áp dụng API 682. Yêu cầu giới hạn phát thải sẽ định hướng việc chọn phớt đôi hoặc phớt có khí chặn. Cần xác định sớm các quy định áp dụng.
## Yếu tố 5: Lắp đặt và bảo trì
Phớt dạng cartridge giúp giảm sai sót khi lắp. Phớt chia đôi hợp với thiết bị lớn khó tháo. Cần cân nhắc nhân lực bảo trì, phụ tùng sẵn có và thời gian dừng máy cho phép.
## Bảng thông tin nên chuẩn bị
- Môi chất, nồng độ, độ nhớt, hạt rắn.
- Nhiệt độ và áp suất buồng phớt, áp suất hút.
- Bản vẽ bơm, kích thước trục và buồng phớt.
- Tiêu chuẩn và yêu cầu phát thải.
## Lời khuyên
Hãy cung cấp bản vẽ hoặc thông số bơm đầy đủ cho nhà cung cấp để được tư vấn cấu hình phớt, vật liệu và sơ đồ phụ trợ phù hợp. Liên hệ SNS-VN để được hỗ trợ.`],
['phot-khi-kho-la-gi',`Phớt khí khô là phớt không tiếp xúc, dùng màng khí cực mỏng giữa hai mặt phớt để làm kín trục máy nén. Do không mài mòn khi vận hành, phớt có ma sát thấp, tuổi thọ dài và rò rỉ rất nhỏ. Bài viết giải thích cách hoạt động, ưu nhược điểm và khi nào nên dùng.
## Cấu tạo cơ bản
Phớt gồm vòng quay gắn với trục, trên mặt vòng có các rãnh xoắn rất nhỏ, vòng tĩnh gắn với thân máy, lò xo ép hai vòng lại và các gioăng phụ. Khi máy dừng, lò xo giữ hai mặt tiếp xúc để làm kín.
## Cách hoạt động
Khi trục quay, rãnh bơm khí vào khe hở và tạo lực nâng đẩy hai mặt phớt tách nhau, khe hở chỉ cỡ vài micromet. Khe hở này tự điều chỉnh để cân bằng lực, nên phớt không tiếp xúc khi vận hành bình thường.
## Các cấu hình phổ biến
- Phớt đơn: cho khí sạch, áp suất thấp.
- Phớt tandem: phớt chính và phớt dự phòng, phổ biến nhất với khí hydrocarbon.
- Phớt đôi: dùng khí chặn như nitơ khi không được phép rò khí công nghệ.
## Khi nào nên dùng phớt khí khô
- Máy nén khí hydrocarbon, hydro, CO2 hoặc khí tổng hợp.
- Khi cần giảm rò rỉ và phát thải.
- Khi muốn bỏ hệ thống dầu làm kín phức tạp.
## Hệ thống hỗ trợ
Phớt cần bảng điều khiển khí để lọc, điều áp và đo lưu lượng khí cấp. Chất lượng khí cấp là yếu tố quyết định độ tin cậy.
## Hạn chế cần biết
Phớt nhạy với hạt rắn và chất lỏng lọt vào khe hở, cần khí sạch và khô, và cần chú ý lúc khởi động và dừng máy. Chi phí đầu tư và hệ thống hỗ trợ cao hơn phớt thông thường.
## Điều kiện để phớt hoạt động tốt
Khí cấp phải sạch, khô và có áp suất cao hơn buồng phớt. Hệ thống hỗ trợ cần được thiết kế đúng theo điều kiện máy nén. Liên hệ SNS-VN để được tư vấn.`],
['bao-tri-phot-co-khi',`Phần lớn sự cố phớt cơ khí đến từ vận hành và lắp đặt chứ không phải lỗi sản xuất. Phát hiện sớm dấu hiệu bất thường giúp tránh hỏng hóc và dừng máy ngoài kế hoạch. Bài viết tóm tắt các dấu hiệu cảnh báo và thực hành bảo trì giúp kéo dài tuổi thọ phớt.
## Dấu hiệu cảnh báo
- Rò rỉ tăng dần hoặc có vệt ẩm quanh phớt.
- Tiếng kêu, rung động hoặc nhiệt độ tăng bất thường.
- Cặn bám hoặc mài mòn tại mặt phớt.
- Mức chất lỏng chặn hoặc đệm giảm nhanh.
- Áp suất hệ thống phụ trợ dao động.
## Phân biệt rò rỉ bình thường và bất thường
Một lượng nhỏ hơi ẩm trong thời gian chạy rà là bình thường. Rò rỉ liên tục tăng dần, có giọt chảy hoặc kèm tiếng kêu là dấu hiệu cần kiểm tra. Với môi chất nguy hiểm, mọi rò rỉ đều phải xử lý ngay.
## Cách kéo dài tuổi thọ phớt
- Không để bơm chạy khô.
- Căn chỉnh trục và kiểm tra rung định kỳ.
- Lắp đặt đúng quy trình, dùng phớt cartridge khi có thể.
- Duy trì hệ thống xả và làm mát phớt hoạt động tốt.
- Vận hành bơm trong vùng lưu lượng thiết kế.
## Bảo trì phòng ngừa
Lập lịch kiểm tra định kỳ cho hệ thống phụ trợ, bình chứa và đường ống, kiểm tra mức và áp suất chất lỏng chặn, thay lõi lọc và kiểm tra gioăng theo khuyến cáo của nhà sản xuất.
## Lưu trữ phụ tùng
Giữ phớt trong bao bì gốc, nơi khô mát, tránh ánh nắng và hóa chất. Gioăng đàn hồi có hạn dùng nên cần luân chuyển kho.
## Theo dõi hiệu quả
Ghi lại tuổi thọ từng phớt, nguyên nhân hỏng và chi phí. Chỉ số như thời gian trung bình giữa hai lần hỏng giúp đánh giá hiệu quả và định hướng nâng cấp. Liên hệ SNS-VN nếu cần hỗ trợ kỹ thuật.`]
];
const ART=[
['product','mechanical-seals-for-pumps',`Phớt cơ khí cho bơm (mechanical seal) là giải pháp làm kín trục quay phổ biến nhất trong bơm ly tâm công nghiệp. Phớt giúp ngăn rò rỉ chất lỏng ra môi trường, giảm thất thoát sản phẩm, hạn chế mài mòn trục và bảo đảm an toàn cho nhà máy. So với bao kín dạng tết (gland packing), phớt cơ khí rò rỉ thấp hơn nhiều, tiêu tốn ít công suất hơn và ít phải bảo dưỡng hơn.
## Nguyên lý hoạt động của phớt cơ khí
Phớt gồm một mặt làm kín quay cùng trục và một mặt làm kín đứng yên gắn với thân bơm. Hai mặt được lò xo hoặc ống xếp ép sát vào nhau, giữa chúng là một màng chất lỏng cực mỏng vừa bôi trơn vừa làm kín. Độ phẳng của mặt phớt và chất lượng màng chất lỏng quyết định trực tiếp tuổi thọ của phớt.
## Các loại phớt cơ khí cho bơm phổ biến
- Phớt đơn: cấu tạo đơn giản, chi phí thấp, phù hợp chất lỏng không độc hại.
- Phớt đôi: có chất lỏng chặn hoặc đệm giữa hai phớt, dùng cho môi chất độc hại, dễ cháy hoặc chứa hạt rắn.
- Phớt cartridge: lắp sẵn thành cụm, giảm sai sót khi lắp đặt và rút ngắn thời gian dừng máy.
- Phớt ống xếp kim loại: chịu nhiệt độ cao hoặc rất thấp, không dùng gioăng đàn hồi chuyển động.
- Phớt chia đôi: thay thế mà không cần tháo bơm hoặc động cơ.
## Vật liệu mặt phớt và gioăng
Mặt phớt thường dùng silicon carbide, tungsten carbide, carbon graphite hoặc ceramic. Gioăng làm kín phụ có thể là FKM, EPDM, PTFE hoặc FFKM. Việc chọn vật liệu phụ thuộc vào nhiệt độ, tính ăn mòn, độ nhớt và hàm lượng hạt rắn trong môi chất.
## Tiêu chuẩn API 682
Với bơm trong ngành dầu khí và hóa dầu, phớt và hệ thống phụ trợ thường được thiết kế theo API 682 (ISO 21049). Tiêu chuẩn này quy định cách phân loại, các cấu hình lắp đặt và các sơ đồ đường ống xả, làm mát (piping plan) nhằm tăng độ tin cậy và tuổi thọ phớt.
## Cách chọn phớt cơ khí phù hợp
Để chọn đúng phớt, cần biết: loại bơm và kích thước trục, tốc độ quay, áp suất và nhiệt độ buồng phớt, thành phần và độ nhớt của môi chất, hàm lượng hạt rắn cùng yêu cầu về phát thải. Cung cấp đầy đủ thông tin giúp rút ngắn thời gian chọn mẫu và tránh chọn sai.
## Nguyên nhân phớt cơ khí hỏng sớm
- Bơm chạy khô hoặc mất màng chất lỏng.
- Rung động, lệch trục hoặc ổ trục mòn.
- Lắp đặt sai hoặc xử lý mặt phớt không cẩn thận.
- Hạt rắn mài mòn, môi chất kết tinh hoặc bay hơi tại mặt phớt.
## Tư vấn phớt cơ khí cho bơm
SNS-VN hỗ trợ tư vấn lựa chọn, cung cấp và bảo trì phớt cơ khí cho nhiều loại bơm trong các ngành dầu khí, lọc hóa dầu, hóa chất và điện lực. Hãy liên hệ để được tư vấn và báo giá.`],
['product','dry-gas-seals-for-compressors',`Phớt khí khô cho máy nén (dry gas seal) là loại phớt không tiếp xúc, dùng khí sạch tạo màng làm kín giữa hai mặt phớt. Giải pháp này được dùng rộng rãi cho máy nén ly tâm, máy nén đường ống và tua-bin trong ngành dầu khí, hóa dầu, với ưu điểm rò rỉ thấp, ma sát nhỏ và độ tin cậy cao.
## Nguyên lý hoạt động
Mặt phớt quay được gia công các rãnh xoắn rất nhỏ. Khi trục quay, rãnh đưa khí vào khe hở và tạo lực nâng đẩy hai mặt phớt tách nhau ra, khe hở chỉ vài micromet. Vì không có tiếp xúc khi vận hành nên phớt gần như không mài mòn. Khi máy dừng, lò xo ép hai mặt lại để giữ kín.
## Ưu điểm của phớt khí khô
- Không dùng dầu làm kín nên không nhiễm bẩn khí công nghệ.
- Ma sát thấp, tiết kiệm năng lượng so với phớt dầu.
- Lượng khí rò rỉ rất nhỏ, giảm phát thải.
- Tuổi thọ cao và ít phải bảo trì.
- Hệ thống đơn giản hơn hệ thống dầu làm kín truyền thống.
## Các cấu hình phổ biến
Cấu hình đơn dùng cho khí sạch, áp thấp. Cấu hình tandem gồm phớt chính và phớt dự phòng, là lựa chọn phổ biến nhất cho khí hydrocarbon. Cấu hình đôi dùng khí chặn (thường là nitơ) khi không được phép rò khí công nghệ ra ngoài. Phớt ngăn cách (separation seal) dạng vòng carbon bảo vệ ổ trục khỏi khí rò và dầu bôi trơn.
## Hệ thống hỗ trợ phớt khí khô
Bảng điều khiển khí (gas panel) gồm bộ lọc, van điều áp, đồng hồ lưu lượng và cảm biến áp suất chênh lệch để cấp khí sạch, khô cho phớt và cảnh báo sớm khi có bất thường. Khi khí dễ ngưng tụ, cần gia nhiệt (heat tracing). Thiết kế thường tham chiếu các tiêu chuẩn như API 692 và API 617.
## Ứng dụng
Máy nén khí thiên nhiên, khí tổng hợp, khí hydro, CO2, khí lò cao cùng các trạm nén trên đường ống dẫn khí.
## Lưu ý khi vận hành
Khí cấp phải sạch, khô và có áp suất cao hơn buồng phớt. Cần theo dõi lưu lượng rò rỉ và áp suất chênh lệch, tránh để chất lỏng lọt vào phớt khi khởi động và dừng máy. Bảo dưỡng định kỳ theo khuyến cáo của nhà sản xuất sẽ kéo dài tuổi thọ phớt.
## Tư vấn phớt khí khô
SNS-VN hỗ trợ tư vấn lựa chọn, cung cấp phớt khí khô và hệ thống hỗ trợ cho máy nén. Hãy liên hệ để được báo giá theo thông số máy của bạn.`],
['industry','oil-and-gas',`Ngành dầu khí đòi hỏi giải pháp làm kín cho bơm và máy nén hoạt động liên tục trong điều kiện áp suất cao, nhiệt độ cao và môi chất nguy hiểm. Một sự cố rò rỉ không chỉ gây thất thoát sản phẩm mà còn có thể dẫn đến cháy nổ, ô nhiễm và dừng sản xuất. Phớt cơ khí và phớt khí khô đáng tin cậy là yếu tố then chốt của vận hành an toàn.
## Thiết bị cần làm kín trong ngành dầu khí
- Bơm vận chuyển dầu thô, bơm đường ống và bơm bơm ép.
- Máy nén khí thiên nhiên, khí đồng hành và khí nâng.
- Thiết bị tách, xử lý và chế biến khí tại giàn khoan, FPSO và nhà máy xử lý khí.
## Thách thức của môi trường dầu khí
Môi chất thường là hydrocarbon nhẹ dễ bay hơi, có thể chứa H2S, CO2, cát và hạt rắn. Áp suất cao làm tăng tải lên mặt phớt, còn nhiệt độ thay đổi lớn ảnh hưởng đến vật liệu gioăng. Ngoài ra còn có yêu cầu nghiêm ngặt về phát thải và an toàn.
## Giải pháp làm kín phù hợp
Phớt cơ khí dạng cartridge theo API 682 cho bơm, phớt đôi có hệ thống chất lỏng chặn cho môi chất độc hại, phớt khí khô kèm bảng điều khiển khí cho máy nén, và vật liệu chịu ăn mòn, chịu hạt rắn cho dịch vụ khắc nghiệt. Các sơ đồ phụ trợ như plan 11, 32, 52, 53 và 54 được chọn theo mức độ nguy hiểm của môi chất.
## Lợi ích khi chọn đúng giải pháp
- Giảm rò rỉ và phát thải ra môi trường.
- Tăng thời gian giữa hai lần bảo dưỡng.
- Giảm chi phí dừng máy ngoài kế hoạch.
- Đáp ứng yêu cầu an toàn của chủ đầu tư.
## Liên hệ tư vấn
SNS-VN tư vấn giải pháp làm kín cho bơm và máy nén trong ngành dầu khí, từ lựa chọn phớt đến hệ thống hỗ trợ và dịch vụ bảo trì. Hãy liên hệ để được hỗ trợ.`],
['industry','refinery',`Nhà máy lọc dầu vận hành liên tục nhiều năm với các môi chất nóng, dễ cháy, ăn mòn và có độ nhớt cao. Từ chưng cất dầu thô, cracking xúc tác, hydrocracking, hydrotreating đến reforming, mọi công đoạn đều cần bơm và máy nén được làm kín tốt. Phớt cơ khí, phớt khí khô và hệ thống phụ trợ phù hợp giúp giảm rò rỉ, bảo đảm an toàn và kéo dài chu kỳ vận hành.
## Các công đoạn lọc dầu cần giải pháp làm kín
- Chưng cất dầu thô và chưng cất chân không.
- Cracking xúc tác tầng sôi (FCC) và cốc hóa.
- Hydrocracking, hydrotreating và xử lý hydro.
- Reforming, tách chiết hợp chất thơm và sản xuất nhiên liệu sạch.
## Yêu cầu khắt khe với phớt trong nhà máy lọc dầu
Dầu nặng nhiệt độ cao, môi chất chứa lưu huỳnh và hạt xúc tác, khí hydro áp suất cao đều tạo điều kiện làm việc khắc nghiệt cho mặt phớt. Rò rỉ hydrocarbon nóng có nguy cơ bốc cháy, vì vậy phớt phải ổn định, bền nhiệt và có hệ thống giám sát tốt.
## Giải pháp đề xuất
Phớt ống xếp kim loại cho bơm nhiệt độ cao, phớt đôi kèm hệ thống chất lỏng chặn cho môi chất độc hại, các sơ đồ phụ trợ làm mát, quench và xả theo API 682, và phớt khí khô cho máy nén hydro, máy nén khí công nghệ. Vật liệu mặt phớt như silicon carbide giúp tăng khả năng chịu mài mòn và nhiệt.
## Lợi ích
- Vận hành an toàn, giảm nguy cơ cháy nổ.
- Giảm tổn thất sản phẩm và phát thải.
- Kéo dài thời gian giữa hai kỳ đại tu.
- Giảm chi phí bảo trì tổng thể.
## Liên hệ tư vấn
SNS-VN hỗ trợ tư vấn, cung cấp phớt và hệ thống phụ trợ cho bơm, máy nén trong nhà máy lọc dầu. Hãy liên hệ để được hỗ trợ theo thông số thiết bị của bạn.`]
];
const IMG=/^(https?:\/\/[^\s|]+\.(png|jpe?g|webp|gif|svg)(\?[^\s|]*)?|\/img\/\w+)(\|[smlf])?$/i;
const VID=/^(?:https?:\/\/(?:(?:www\.|m\.)?youtube\.com\/(?:watch\?(?:[^\s&]*&)*v=|shorts\/|embed\/)|youtu\.be\/)[\w-]{11}(?:[?&#]\S*)?|https?:\/\/\S+\.(?:mp4|webm)(?:\?\S*)?)$/i;
const YTID=x=>(String(x).match(/(?:v=|shorts\/|embed\/|youtu\.be\/)([\w-]{11})/)||[])[1];
const VD=(x,pw,a)=>{x=x.trim();if(!VID.test(x))return'';const id=YTID(x);
 if(id)return pw?`<div class=vd><p class=vp>▶ Video YouTube: ${id}</p></div>`:`<div class=vd><iframe src="https://www.youtube-nocookie.com/embed/${id}" title="${E(a||'Video')}" loading=lazy allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen referrerpolicy=strict-origin-when-cross-origin></iframe></div>`;
 return pw?`<div class=vd><p class=vp>▶ Video: ${E(x)}</p></div>`:`<div class=vd><video controls preload=metadata playsinline src="${E(x)}"></video></div>`};
const LN=s=>(s||'').split('\n').map(x=>x.trim()).filter(Boolean);
const NT=s=>LN(s).filter(x=>!IMG.test(x)&&!VID.test(x)).join('\n');
const img=b=>(LN(b).find(x=>IMG.test(x))||'').split('|')[0],pic=r=>img(r.vi_b)||img(r.en_b);
const txt=(b,n=155)=>LN(b).filter(x=>!IMG.test(x)&&!VID.test(x)).map(x=>x.replace(/^(#{1,3} |[-•>] )/,'').replace(/\*\*?/g,'').replace(/\[([^\]]+)\]\([^)]+\)/g,'$1')).join(' ').slice(0,n);
const dsc=(b,n=155)=>{const x=txt(b,400).replace(/\s+/g,' ').trim();if(x.length<=n)return x;const c=x.slice(0,n-1),i=c.lastIndexOf(' ');return (i>n*.6?c.slice(0,i):c).replace(/[,;:.\-\s]+$/,'')};
const wc=b=>LN(b).filter(x=>!IMG.test(x)&&!VID.test(x)).join(' ').split(/\s+/).filter(Boolean).length;
const VO=(b,t,r)=>r.ts>1e12?LN(b).filter(x=>VID.test(x)&&YTID(x)).map(x=>({'@context':'https://schema.org','@type':'VideoObject',name:t,description:dsc(b)||t,thumbnailUrl:['https://i.ytimg.com/vi/'+YTID(x)+'/hqdefault.jpg'],uploadDate:new Date(r.ts).toISOString(),embedUrl:'https://www.youtube.com/embed/'+YTID(x)})):[];
const SEO0={site:'',ht:{vi:'',en:''},hd:{vi:'',en:''},gsc:'',ga:''};
const SEO=r=>{let j={};try{j=JSON.parse((r&&r.vi_b)||'{}')}catch(e){}return{...SEO0,...j,ht:{...SEO0.ht,...j.ht},hd:{...SEO0.hd,...j.hd}}};
const DH={vi:{t:'Phớt cơ khí Sino Seal tại Việt Nam | SNS-VN',d:'SNS-VN cung cấp phớt cơ khí, phớt khí khô, hệ thống phụ trợ và tư vấn kỹ thuật làm kín cho bơm, máy nén ngành dầu khí, hóa chất, điện lực tại Việt Nam.'},en:{t:'SNS-VN | Mechanical Seals and Dry Gas Seals',d:'SNS-VN supplies mechanical seals, dry gas seals, support systems and technical support for pumps and compressors in oil & gas, chemicals and power in Vietnam.'}};
const LD={vi:{products:'Danh mục phớt cơ khí, phớt khí khô, hệ thống phụ trợ và linh kiện làm kín cho bơm, máy nén và thiết bị quay của SNS-VN.',industries:'Giải pháp làm kín cho các ngành dầu khí, lọc dầu, hóa dầu, hóa chất, điện lực và các ngành công nghiệp khác.',news:'Tin tức và bài viết kỹ thuật về phớt cơ khí, phớt khí khô, tiêu chuẩn API 682 và giải pháp làm kín cho thiết bị quay.'},en:{products:'Mechanical seals, dry gas seals, support systems and sealing components for pumps, compressors and rotating equipment from SNS-VN.',industries:'Sealing solutions for oil and gas, refinery, petrochemical, chemical, power and other industries.',news:'News and technical articles on mechanical seals, dry gas seals, API 682 and sealing solutions for rotating equipment.'}};
const inl=s=>E(s).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\*(.+?)\*/g,'<em>$1</em>').replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g,'<a href="$2">$1</a>').replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g,'<a href="$2" target="_blank" rel="noopener nofollow">$1</a>');
const fig=(x,a)=>{const[u,z]=x.split('|');return`<figure class="fi${z&&z!='m'?' '+z:''}"><img src="${E(u)}" alt="${E(a||'')}" loading=lazy onerror="this.parentNode.remove()"></figure>`};
const B=(s,a,hh,pw,tl)=>{let o='',m='',k=0,hn=0;const hl=[];const h2=LN(s).some(x=>x.startsWith('## '));const cl=()=>{if(m=='ul')o+='</ul>';if(m=='tb')o+='</table></div>';m=''};
 for(const x of LN(s)){const li=/^[-•] /.test(x),tr=/\S \| \S/.test(x)&&!/^#/.test(x);
  if((m=='ul'&&!li)||(m=='tb'&&!tr))cl();
  if(li){if(m!='ul'){o+='<ul>';m='ul'}o+=`<li>${inl(x.slice(2))}</li>`}
  else if(tr){const hd=m!='tb';if(hd){o+='<div class=tw><table>';m='tb'}o+='<tr>'+x.split(' | ').map(c=>hd?`<th>${inl(c)}</th>`:`<td>${inl(c)}</td>`).join('')+'</tr>'}
  else if(VID.test(x))o+=VD(x,pw,a);
  else o+=IMG.test(x)?fig(x,a&&(k++?a+' ('+k+')':a)):x.startsWith('### ')?`<h${hh?(h2?3:2):4}>${inl(x.slice(4))}</h${hh?(h2?3:2):4}>`:x.startsWith('## ')?(hh?(hn++,hl.push(x.slice(3)),`<h2 id=m${hn}>${inl(x.slice(3))}</h2>`):`<h3>${inl(x.slice(3))}</h3>`):x.startsWith('> ')?`<blockquote>${inl(x.slice(2))}</blockquote>`:`<p>${inl(x)}</p>`}
 cl();if(hh&&hl.length>=4){const f=o.indexOf('</p>'),g=o.indexOf('<h2'),tc=`<nav class=toc><b>${E(tl||'Mục lục')}</b><ol>${hl.map((y,j)=>`<li><a href="#m${j+1}">${E(y.replace(/\*+/g,'').replace(/\[([^\]]+)\]\([^)]*\)/g,'$1'))}</a></li>`).join('')}</ol></nav>`;o=f>-1&&(g<0||f<g)?o.slice(0,f+4)+tc+o.slice(f+4):tc+o}return o};
const SL=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const U=(l,p)=>l=='en'?'/en'+(p=='/'?'':p):p;
const sha=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))].map(b=>b.toString(16).padStart(2,'0')).join('');
const LX={vi:'Vietnamese',en:'English'};
const LOOP=t=>/(\b[\p{L}\d]+\b)(\s+\1\b){3,}/iu.test(t);
function good(a,b){if(!b||LOOP(b))return false;const LK=/\/img\/abc|translated text\]|italic text\*/;if(LK.test(b)&&!LK.test(a))return false;if(LN(b).length>LN(a).length+2)return false;const C=(t,r)=>t.split('\n').filter(x=>r.test(x.trim())).length;
 if(C(a,/^## /)!=C(b,/^## /)||C(a,/^- /)!=C(b,/^- /))return false;
 for(const x of LN(a))if(IMG.test(x)&&!b.includes(x))return false;
 const r=b.length/(a.length||1);return r>.35&&r<3}
async function llm(env,s,f,t){const r=await env.AI.run('@cf/meta/llama-3.3-70b-instruct-fp8-fast',{messages:[{role:'system',content:`You are a professional technical translator for industrial sealing equipment. Translate the user text from ${LX[f]} to ${LX[t]}. Keep every line break and blank line. Keep all Markdown markers exactly: line prefixes "# ", "## ", "### ", "- ", "> ", and inline **bold**, *italic*, [text](url) (translate the text, keep the url). Leave lines that are only an image path such as /img/abc or /img/abc|l unchanged. Keep brand names, model names, numbers and units. Output only the translation, no notes.`},{role:'user',content:s}],max_tokens:4096,temperature:.2});return String(r.response||'').replace(/^(here is|here's|sure|translation)[^\n]*\n+/i,'').trim()}
function chunks(s,n=1300){const o=[];let c='';for(const l of s.split('\n')){if(c&&c.length+l.length>n){o.push(c);c=''}c+=(c?'\n':'')+l}if(c)o.push(c);return o}
async function m2(env,s,f,t){let n=0;return(await Promise.all(s.split('\n').map(async x=>{const m=x.match(/^(#{1,3} |[-•>] )?([\s\S]*)$/);if(!m[2].trim()||IMG.test(m[2].trim())||++n>38)return x;try{const o=(await env.AI.run('@cf/meta/m2m100-1.2b',{text:m[2],source_lang:L[f],target_lang:L[t]})).translated_text;return LOOP(o)||o.length>m[2].length*3+30?x:(m[1]||'')+o}catch(e){return x}}))).join('\n')}
async function tr(env,s,f,t){const vs=[];s=(s||'').replace(/\r/g,'').split('\n').map(x=>VID.test(x.trim())?'/img/vid'+(vs.push(x.trim())-1):x).join('\n');const o=await tr0(env,s,f,t);return vs.length?o.replace(/^\/img\/vid(\d+)[ \t]*$/gm,(_,i)=>vs[+i]||''):o}
async function tr0(env,s,f,t){if(!LN(s).some(x=>!IMG.test(x)))return s;
 return(await Promise.all(chunks(s).map(async c=>{if(!LN(c).some(x=>!IMG.test(x)))return c;for(let i=0;i<2;i++){try{const o=await llm(env,c,f,t);if(good(c,o))return o}catch(e){}}return await m2(env,c,f,t)}))).join('\n')}
const IC=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const ICS={pin:'<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>',ph:'<path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .4 1.9.7 2.8a2 2 0 01-.5 2.1L8.1 9.9a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.8.7a2 2 0 011.7 2z"/>',ml:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 7l-10 6L2 7"/>',cl:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',gl:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 010 20M12 2a15 15 0 000 20"/>',ch:'<path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>',grid:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>',box:'<path d="M21 8l-9-5-9 5v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',fac:'<path d="M2 20V8l6 4V8l6 4V4h4v16z"/>',file:'<path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h8"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',img:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/>',set2:'<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',inb:'<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5.1L2 12v6a2 2 0 002 2h16a2 2 0 002-2v-6l-3.5-6.9A2 2 0 0016.8 4H7.2a2 2 0 00-1.7 1.1z"/>'};
const CI0={phone:'',hotline:'',email:'contact@sns-vn.com',website:'sns-vn.com',zalo:'',map:'',address:{vi:'',en:''},hours:{vi:'Thứ Hai - Thứ Sáu: 8:00 - 17:30',en:'Monday - Friday: 8:00 AM - 5:30 PM'}};
const CI=r=>{let j={};try{j=JSON.parse((r&&r.vi_b)||'{}')}catch(e){}return{...CI0,...j,address:{...CI0.address,...j.address},hours:{...CI0.hours,...j.hours}}};
const tel=x=>'tel:'+String(x).replace(/[^\d+]/g,'');
const CR=(ci,l)=>{const v=l=='vi';return[['pin',v?'Địa chỉ':'Address',ci.address[l]],['ph',v?'Điện thoại':'Phone',ci.phone,tel(ci.phone)],['ph','Hotline',ci.hotline,tel(ci.hotline)],['ml','Email',ci.email,'mailto:'+ci.email],['cl',v?'Giờ làm việc':'Working hours',ci.hours[l]],['gl','Website',ci.website,'https://'+String(ci.website).replace(/^https?:\/\//,'')],['ch','Zalo',ci.zalo,'https://zalo.me/'+String(ci.zalo).replace(/\D/g,'')]].filter(x=>x[2]).map(x=>({k:x[0],ic:IC(ICS[x[0]]),lb:x[1],v:x[2],hr:x[3]}))};
const CSS=`:root{--b:#0b5cb5;--n:#0a2f55;--g:#f1f5f8}*{box-sizing:border-box;margin:0}body{font:16px/1.6 Segoe UI,Arial,sans-serif;color:#1c2733}a{color:inherit;text-decoration:none}ul{list-style:none;padding:0}.w{max-width:1240px;margin:auto;padding:0 20px}header{position:sticky;top:0;background:#fff;box-shadow:0 1px #dde4ea;z-index:30}header .w{display:flex;align-items:center;justify-content:space-between;min-height:84px}.lg{font:800 30px Arial;color:var(--b)}nav>ul{display:flex;align-items:center}nav li{position:relative}nav>ul>li>a{display:block;padding:30px 16px;font-weight:700;color:var(--b);text-transform:uppercase;font-size:15px}nav li ul{display:none;position:absolute;left:0;top:100%;background:#fff;min-width:270px;border-top:3px solid var(--n);box-shadow:0 8px 24px rgba(0,0,0,.14)}nav li:hover>ul{display:block}nav li ul a{display:block;padding:11px 16px;font-size:14px;border-bottom:1px solid #eef1f4}nav li ul a:hover{background:var(--g);color:var(--b)}.hero{position:relative;height:580px;background:linear-gradient(100deg,#0a58b0 40%,#a9c3df);color:#fff;overflow:hidden}.sl{position:absolute;inset:0;opacity:0;transition:opacity .6s;display:flex;align-items:center;pointer-events:none}.sl.on{opacity:1;pointer-events:auto}.sl .w{display:grid;grid-template-columns:1fr 1fr;gap:30px;align-items:center;width:100%}.hero h1,.hero h2{font-size:46px;line-height:1.15;margin-bottom:18px;color:#fff;text-transform:uppercase}.hero p{font-size:18px;max-width:560px;margin-bottom:26px}.sl img{width:100%;max-height:430px;object-fit:contain;border-radius:14px;box-shadow:0 18px 50px rgba(0,0,0,.35)}.bt{display:inline-block;background:var(--b);color:#fff;padding:12px 26px;font-weight:600}.hero .bt{background:none;border:1px solid #fff;border-radius:40px}.ct{position:absolute;left:0;right:0;bottom:26px}.ct .w{display:flex;justify-content:space-between;align-items:center}.dts{display:flex;gap:10px}.dt{width:12px;height:12px;border-radius:6px;background:rgba(255,255,255,.55);cursor:pointer;transition:width .3s}.dt.on{width:38px;background:var(--n)}.ct button{width:46px;height:46px;margin-left:12px;border-radius:50%;border:1px solid #fff;background:none;color:#fff;font-size:24px;cursor:pointer}section{padding:56px 0}h1,h2{font-size:30px;margin-bottom:22px;color:#0b1b2b}h3{margin:18px 0 8px;color:var(--n)}.gr{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:22px}.cd{border:1px solid #dde4ea;padding:18px;text-align:center;background:#fff}.cd:hover{box-shadow:0 8px 24px rgba(11,92,181,.16)}.cd img,.im{display:block;width:100%;height:190px;object-fit:contain;background:var(--g);border-radius:6px;margin-bottom:12px}.cd h3{font-size:17px;font-weight:500;margin:0;color:inherit}.alt{background:var(--g)}.sd{display:grid;grid-template-columns:270px 1fr;gap:36px}.sd aside li a{display:block;padding:9px 12px;border-bottom:1px solid #e3e9ee;font-size:15px}.sd aside li a:hover,.sd aside .on{color:var(--b);font-weight:700}.ar{max-width:860px}.ar p{margin-bottom:14px}.ar img{max-width:100%}.fi{display:flex;justify-content:center;align-items:center;background:#f3f6fa;border-radius:12px;padding:10px;margin:18px auto;max-width:460px;--mh:320px}.fi.s{max-width:260px;--mh:200px}.fi.l{max-width:720px;--mh:460px}.fi.f{max-width:100%;--mh:540px}.fi img{max-width:100%;max-height:var(--mh);width:auto;height:auto;object-fit:contain;margin:0;display:block}.ar a{color:var(--b);text-decoration:underline}.ar h4{margin:16px 0 6px;color:#0b1b2b}.ix .fi{max-width:552px;--mh:384px}.ix .fi.s{max-width:312px;--mh:240px}.ix .fi.l{max-width:864px;--mh:552px}.ix .fi.f{max-width:100%;--mh:648px}.vd{position:relative;aspect-ratio:16/9;width:100%;max-width:860px;margin:20px auto;border-radius:12px;overflow:hidden;background:#0b1b2b}.vd iframe,.vd video{position:absolute;inset:0;width:100%;height:100%;border:0}.vp{color:#fff;display:grid;place-items:center;height:100%;margin:0}.toc{background:#f3f6fa;border-left:4px solid var(--b);border-radius:8px;padding:14px 18px;margin:20px 0}.toc b{display:block;margin-bottom:6px;color:var(--n)}.toc ol{margin:0;padding-left:20px}.toc li{margin:4px 0}.toc a{color:var(--b)}.ax h2[id]{scroll-margin-top:96px}.ax h2{font-size:24px;margin:28px 0 10px;color:var(--n)}.ax h3{font-size:19px;margin:20px 0 6px;color:#0b1b2b}.ar blockquote{border-left:4px solid var(--b);background:#f6f9fc;padding:8px 16px;margin:14px 0;color:#394450}.tw{overflow-x:auto;margin:14px 0}.ar table{border-collapse:collapse;width:100%}.ar th,.ar td{border:1px solid #dde4ea;padding:8px 10px;text-align:left;vertical-align:top}.ar th{background:#f1f5f8}.ar ul{list-style:disc;margin:0 0 14px 22px}footer{background:#dde2e0 radial-gradient(circle,#c3cbc8 2px,transparent 2px) 0 0/14px 14px;padding-top:50px;color:#394450}.fg{display:grid;grid-template-columns:repeat(4,1fr);gap:26px}.fg .fh{font-weight:700;font-size:21px;color:var(--n);margin-bottom:14px}.fg li{margin-bottom:7px;font-size:14px}.fg a:hover{color:var(--b)}.pl{white-space:pre-line;font-size:14px}.fd{margin:36px 0;font-size:15px}.cp{background:var(--n);color:#fff;padding:18px 0;font-size:14px}.nt{font-size:13px;line-height:1.5;color:#394450;margin:0 16px;max-width:320px;border-left:2px solid #dde4ea;padding-left:14px}.pgh{background:linear-gradient(100deg,#0a58b0,#0a2f55);color:#fff;padding:70px 0 90px}.pgh h1{color:#fff;margin:0 0 8px;font-size:38px}.pgh p{opacity:.88;max-width:640px;font-size:18px}.cg{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:20px;margin-top:-56px}.cc{background:#fff;border-radius:14px;padding:24px;box-shadow:0 10px 30px rgba(10,47,85,.12);border:1px solid #e3eaf2}.cc i{display:grid;place-items:center;width:46px;height:46px;border-radius:12px;background:#e8f1fb;color:var(--b);margin-bottom:12px}.cc i svg{width:22px;height:22px}.cc h4{font-size:14px;color:#5b6773;font-weight:600;margin-bottom:4px}.cc p,.cc a{font-size:16px;font-weight:600;color:#0b1b2b;word-break:break-word}.cw{display:grid;grid-template-columns:1fr 1fr;gap:36px;align-items:stretch}.cf{display:grid;gap:12px}.cf input,.cf textarea{width:100%;padding:13px 14px;border:1px solid #cfd9e4;border-radius:10px;font:inherit;background:#fff}.cf input:focus,.cf textarea:focus{outline:2px solid #0b5cb5;border-color:transparent}.cf button{font:inherit;font-weight:600}.hp{position:absolute;left:-9999px}.ok{background:#e7f7ee;border:1px solid #b6e5c8;color:#14663a;padding:12px 14px;border-radius:10px;margin-bottom:12px}.mp{border-radius:14px;overflow:hidden;background:#fff;min-height:380px;display:grid;place-items:center;color:#7a8a99;text-align:center;padding:20px;border:1px solid #e3eaf2}.mp iframe{width:100%;height:100%;min-height:380px;border:0;display:block}@media(max-width:800px){.cw{grid-template-columns:1fr}.cg{margin-top:-40px}.hero h1,.hero h2{font-size:28px}.sl .w,.sd{grid-template-columns:1fr}.sl img{display:none}.fg{grid-template-columns:1fr 1fr}}
.mb,.sb,.at{display:none}.bc{font-size:13px;color:#5b6773;margin-bottom:10px}.bc a{color:var(--b)}.by{font-size:13px;color:#5b6773;margin:0 0 14px}.cta{background:var(--g);border-left:4px solid var(--b);border-radius:8px;padding:16px 20px;margin:28px 0}.cta p{margin:0 0 8px}.intro{padding:40px 0 10px}.intro h1{font-size:30px}.intro p{max-width:900px;margin-bottom:14px}.mp:empty{display:none}.cw:has(.mp:empty){grid-template-columns:1fr}nav a.lb{border:1px solid var(--b);border-radius:4px;padding:6px 12px;margin-left:10px;color:var(--b);font-weight:700}
@media(min-width:901px) and (max-width:1200px){nav li:nth-last-child(-n+3)>ul{left:auto;right:0}}
@media(max-width:900px){
header .w{height:64px;min-height:0;flex-wrap:nowrap}
.lg img{height:40px!important}.nt{display:none}
.mb{display:flex;flex-direction:column;justify-content:center;gap:5px;width:44px;height:44px;padding:0 11px;border:1px solid #dde4ea;border-radius:10px;background:#fff;cursor:pointer}
.mb span{display:block;height:2px;background:var(--n);border-radius:2px;transition:transform .2s,opacity .2s}
header.mo .mb span:nth-child(1){transform:translateY(7px) rotate(45deg)}
header.mo .mb span:nth-child(2){opacity:0}
header.mo .mb span:nth-child(3){transform:translateY(-7px) rotate(-45deg)}
nav{display:none;position:fixed;left:0;right:0;top:64px;bottom:0;background:#fff;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:4px 16px 40px;border-top:1px solid #dde4ea}
header.mo nav{display:block}
nav>ul{display:block}
nav>ul>li{display:flex;flex-wrap:wrap;align-items:center;border-bottom:1px solid #eef1f4}
nav>ul>li>a{flex:1;padding:16px 4px;font-size:16px}
.sb{display:block;width:52px;height:52px;background:none;border:0;cursor:pointer;position:relative}
.sb:after{content:'';position:absolute;left:21px;top:18px;width:9px;height:9px;border:solid var(--b);border-width:0 2px 2px 0;transform:rotate(45deg);transition:transform .2s}
li.open>.sb:after{transform:rotate(-135deg);top:22px}
nav li ul{display:none;position:static;width:100%;min-width:0;border:0;box-shadow:none;background:var(--g);border-radius:10px;margin:0 0 12px}
nav li:hover>ul{display:none}
nav li.open>ul{display:block}
nav li ul a{padding:13px 14px;font-size:15px}
nav>ul>li:last-child{border:0;padding-top:18px}
nav a.lb{margin:0;display:inline-block;flex:none;padding:10px 22px}
body.nl{overflow:hidden}}
@media(max-width:800px){
.w{padding:0 16px}section{padding:36px 0}h1,h2{font-size:24px;margin-bottom:16px}
.hero{height:440px}.sl{align-items:flex-start;padding-top:34px}.hero h1,.hero h2{font-size:26px;margin-bottom:12px}
.hero p{font-size:15px;margin-bottom:18px;display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden}
.ct button{width:38px;height:38px;font-size:20px;margin-left:8px}
.sd{display:flex;flex-direction:column;gap:20px}.sd aside{order:2;border-top:1px solid #dde4ea;padding-top:14px;margin-top:8px}
.at{display:block;font-size:15px;color:#5b6773;margin:0 0 4px}
.ax h2{font-size:21px}.ax h3{font-size:17px}
.pgh{padding:44px 0 70px}.pgh h1{font-size:28px}.pgh p{font-size:16px}}
@media(max-width:600px){.gr{grid-template-columns:repeat(2,1fr);gap:12px}.cd{padding:10px}.cd img,.im{height:120px}.cd h3{font-size:14px;line-height:1.35}.fg{grid-template-columns:1fr}}`;

async function init(env){if(init.d)return;const q=s=>env.DB.prepare(s);
 await q('CREATE TABLE IF NOT EXISTS c(type TEXT,slug TEXT,vi_t TEXT,vi_b TEXT,en_t TEXT,en_b TEXT,ts INTEGER,PRIMARY KEY(type,slug))').run();
 await q('CREATE TABLE IF NOT EXISTS im(id TEXT PRIMARY KEY,ct TEXT,d TEXT)').run();
 await q('CREATE TABLE IF NOT EXISTS msg(id INTEGER PRIMARY KEY AUTOINCREMENT,ts INTEGER,name TEXT,phone TEXT,email TEXT,company TEXT,body TEXT,seen INTEGER DEFAULT 0)').run();
 const M=new Set((await q("SELECT slug FROM c WHERE type='set' AND (slug LIKE 'seeded%' OR slug GLOB 'c[0-9]*')").all()).results.map(r=>r.slug));
 if(!M.has('seeded')){let n=1;const b=[q("INSERT INTO c VALUES('set','seeded','','','','',0)")];
  for(const[t,a]of Object.entries(SEED))for(const x of a){const[e,v]=x.split('|');b.push(q('INSERT OR IGNORE INTO c VALUES(?1,?2,?3,?4,?5,?6,?7)').bind(t,SL(e),v,'',e,'',n++))}await env.DB.batch(b)}
 
 if(!M.has('seeded2')){const b=[q("INSERT INTO c VALUES('set','seeded2','','','','',0)")];for(const[t,sl,x]of ART)b.push(q("UPDATE c SET vi_b=CASE WHEN COALESCE(vi_b,'')='' THEN ?1 ELSE vi_b||char(10)||char(10)||?1 END WHERE type=?2 AND slug=?3").bind(x,t,sl));await env.DB.batch(b)}
 if(!M.has('seeded3')){
  const b=[q("INSERT INTO c VALUES('set','seeded3','','','','',0)")];let n=0;
  const im=(sl,k)=>{const id='i_'+sl.replace(/-/g,'_');b.push(q("INSERT OR REPLACE INTO im VALUES(?1,'image/svg+xml',?2)").bind(id,btoa(ILL(k,190+(n++*13)%60))));return'/img/'+id};
  for(const r of PD){const[t,sl,k,a,bu,u]=r.split('|');b.push(q("UPDATE c SET vi_b=CASE WHEN COALESCE(vi_b,'')='' THEN ?1 WHEN vi_b NOT LIKE '%## %' THEN vi_b||char(10)||char(10)||?1 ELSE vi_b END WHERE type=?2 AND slug=?3").bind(im(sl,k)+'\n\n'+a+'\n## Đặc điểm nổi bật\n'+bu.split(';').map(y=>'- '+y).join('\n')+'\n## Ứng dụng\n'+u+'\n## Tư vấn và báo giá\n'+CTA,t=='p'?'product':'industry',sl))}
  for(const[ty,sl,k]of[['product','mechanical-seals-for-pumps','s'],['product','dry-gas-seals-for-compressors','g'],['industry','oil-and-gas','p'],['industry','refinery','p']])b.push(q("UPDATE c SET vi_b=?1||char(10)||char(10)||vi_b WHERE type=?2 AND slug=?3 AND vi_b NOT LIKE '/img/%'").bind(im(sl,k),ty,sl));
  let ts=Date.now();for(const[sl,vt,et,x]of NW)b.push(q('INSERT OR IGNORE INTO c VALUES(?1,?2,?3,?4,?5,?6,?7)').bind('news',sl,vt,im(sl,'n')+'\n\n'+x,et,'',ts--));
  b.push(q("INSERT OR IGNORE INTO c VALUES('set','about','Giới thiệu công ty','','About Us','',0)"),q("UPDATE c SET vi_b=?1 WHERE type='set' AND slug='about' AND COALESCE(vi_b,'')=''").bind(im('about','n')+'\n\n'+ABOUT));
  await env.DB.batch(b)}
 if(!M.has('seeded4')){
  const b=[q("INSERT INTO c VALUES('set','seeded4','','','','',0)")];let n=40;
  const im=(sl,k)=>{const id='i_'+sl.replace(/-/g,'_');b.push(q("INSERT OR REPLACE INTO im VALUES(?1,'image/svg+xml',?2)").bind(id,btoa(ILL(k,190+(n++*13)%60))));return'/img/'+id};
  b.push(q("UPDATE c SET vi_b=CASE WHEN COALESCE(vi_b,'')='' THEN ?1 WHEN vi_b NOT LIKE '%## %' THEN vi_b||char(10)||char(10)||?1 ELSE vi_b END WHERE type='product' AND slug='sims'").bind(im('sims','s')+'\n\n'+SIMS));
  let ts=Date.now()+1000;for(const[sl,k,vt,et,x]of NW2)b.push(q('INSERT OR IGNORE INTO c VALUES(?1,?2,?3,?4,?5,?6,?7)').bind('news',sl,vt,im(sl,k)+'\n\n'+x,et,'',ts--));
  await env.DB.batch(b)}
 if(!M.has('seeded5')){
  const b=[q("INSERT INTO c VALUES('set','seeded5','','','','',0)")];let n=50;
  const im=(sl,k)=>{const id='i_'+sl.replace(/-/g,'_');b.push(q("INSERT OR REPLACE INTO im VALUES(?1,'image/svg+xml',?2)").bind(id,btoa(ILL(k,190+(n++*13)%60))));return'/img/'+id};
  let ts=Date.now()+2000;for(const[sl,k,vt,et,x]of NW3)b.push(q('INSERT OR IGNORE INTO c VALUES(?1,?2,?3,?4,?5,?6,?7)').bind('news',sl,vt,im(sl,k)+'\n\n'+x,et,'',ts--));
  await env.DB.batch(b)}
 if(!M.has('seeded6')){
  const b=[q("INSERT INTO c VALUES('set','seeded6','','','','',0)")];let n=60;
  const im=(sl,k)=>{const id='i_'+sl.replace(/-/g,'_');b.push(q("INSERT OR REPLACE INTO im VALUES(?1,'image/svg+xml',?2)").bind(id,btoa(ILL(k,190+(n++*13)%60))));return'/img/'+id};
  let ts=Date.now()+3000;for(const[sl,k,vt,et,x]of NW4)b.push(q('INSERT OR IGNORE INTO c VALUES(?1,?2,?3,?4,?5,?6,?7)').bind('news',sl,vt,im(sl,k)+'\n\n'+x,et,'',ts--));
  await env.DB.batch(b)}
 if(!M.has('seeded7')){
  const b=[q("INSERT INTO c VALUES('set','seeded7','','','','',0)")];let n=70;
  const im=(sl,k)=>{const id='i_'+sl.replace(/-/g,'_');b.push(q("INSERT OR REPLACE INTO im VALUES(?1,'image/svg+xml',?2)").bind(id,btoa(ILL(k,190+(n++*13)%60))));return'/img/'+id};
  let ts=Date.now()+4000;for(const[sl,k,vt,et,x]of NW5)b.push(q('INSERT OR IGNORE INTO c VALUES(?1,?2,?3,?4,?5,?6,?7)').bind('news',sl,vt,im(sl,k)+'\n\n'+x,et,'',ts--));
  await env.DB.batch(b)}
 if(!M.has('seeded8')){
  const b=[q("INSERT INTO c VALUES('set','seeded8','','','','',0)")];let n=80;
  const im=(sl,k)=>{const id='i_'+sl.replace(/-/g,'_');b.push(q("INSERT OR REPLACE INTO im VALUES(?1,'image/svg+xml',?2)").bind(id,btoa(ILL(k,190+(n++*13)%60))));return'/img/'+id};
  let ts=Date.now()+5000;for(const[sl,k,vt,et,x]of NW6)b.push(q('INSERT OR IGNORE INTO c VALUES(?1,?2,?3,?4,?5,?6,?7)').bind('news',sl,vt,im(sl,k)+'\n\n'+x,et,'',ts--));
  await env.DB.batch(b)}
 if(!M.has('seeded9')){
  const b=[q("INSERT INTO c VALUES('set','seeded9','','','','',0)")];
  for(const[sl,x]of IND2)b.push(q("UPDATE c SET vi_b=CASE WHEN vi_b LIKE '/img/%' THEN substr(vi_b,1,instr(vi_b,char(10))-1)||char(10)||char(10)||?1 ELSE ?1 END,en_b='' WHERE type='industry' AND slug=?2").bind(x,sl));
  await env.DB.batch(b)}
 if(!M.has('seeded10')){
  const b=[q("INSERT INTO c VALUES('set','seeded10','','','','',0)")];
  for(const[sl,x]of PD2)b.push(q("UPDATE c SET vi_b=CASE WHEN vi_b LIKE '/img/%' THEN substr(vi_b,1,instr(vi_b,char(10))-1)||char(10)||char(10)||?1 ELSE ?1 END,en_b='' WHERE type='product' AND slug=?2").bind(x,sl));
  await env.DB.batch(b)}
 if(!M.has('seeded11')){
  const b=[q("INSERT INTO c VALUES('set','seeded11','','','','',0)")];
  for(const[sl,x]of PD3)b.push(q("UPDATE c SET vi_b=CASE WHEN vi_b LIKE '/img/%' THEN substr(vi_b,1,instr(vi_b,char(10))-1)||char(10)||char(10)||?1 ELSE ?1 END,en_b='' WHERE type='product' AND slug=?2").bind(x,sl));
  await env.DB.batch(b)}
 if(!M.has('seeded12')){
  const b=[q("INSERT INTO c VALUES('set','seeded12','','','','',0)")];
  for(const[sl,x]of PD4)b.push(q("UPDATE c SET vi_b=CASE WHEN vi_b LIKE '/img/%' THEN substr(vi_b,1,instr(vi_b,char(10))-1)||char(10)||char(10)||?1 ELSE ?1 END,en_b='' WHERE type='product' AND slug=?2").bind(x,sl));
  await env.DB.batch(b)}
 if(!M.has('seeded13')){
  const b=[q("INSERT INTO c VALUES('set','seeded13','','','','',0)")];
  for(const[sl,x]of NX)b.push(q("UPDATE c SET vi_b=CASE WHEN vi_b LIKE '/img/%' THEN substr(vi_b,1,instr(vi_b,char(10))-1)||char(10)||char(10)||?1 ELSE ?1 END,en_b='' WHERE type='news' AND slug=?2").bind(x,sl));
  await env.DB.batch(b)}
 if(!M.has('seeded14')){
  const b=[q("INSERT INTO c VALUES('set','seeded14','','','','',0)")];
  for(const[sl,x]of NY)b.push(q("UPDATE c SET vi_b=CASE WHEN vi_b LIKE '/img/%' THEN substr(vi_b,1,instr(vi_b,char(10))-1)||char(10)||char(10)||?1 ELSE ?1 END,en_b='' WHERE type='news' AND slug=?2").bind(x,sl));
  await env.DB.batch(b)}
 if(!M.has('seeded15')){
  const sl=[...new Set([...ART.map(x=>x[1]),...PD.map(x=>x.split('|')[1]),...[NW,NW2,NW3,NW4,NW5,NW6,IND2,PD2,PD3,PD4,NX,NY].flatMap(a=>a.map(x=>x[0]))])];
  const b=[q("INSERT INTO c VALUES('set','seeded15','','','','',0)"),q("UPDATE c SET en_b='' WHERE type='set' AND slug='about'")];
  for(let i=0;i<sl.length;i+=40){const c=sl.slice(i,i+40);b.push(q(`UPDATE c SET en_b='' WHERE type IN ('product','industry','news') AND slug IN (${c.map(()=>'?').join(',')})`).bind(...c))}
  await env.DB.batch(b)}
 if(!M.has('c13')){try{const rs=(await q("SELECT type,slug,en_b FROM c WHERE en_b LIKE '%/img/abc%' OR en_b LIKE '%translated text](url)%'").all()).results,b=[q("INSERT OR IGNORE INTO c VALUES('set','c13','','','','',0)")];
  for(const r of rs){const nb=r.en_b.split('\n').filter(l=>!/^\/img\/abc\s*$/.test(l.trim())&&!/\[translated text\]\(url\)/.test(l)).join('\n');b.push(q('UPDATE c SET en_b=?1 WHERE type=?2 AND slug=?3').bind(nb,r.type,r.slug))}
  await env.DB.batch(b)}catch(e){console.error('CLEAN failed: '+(e&&e.message))}}
 init.d=1}
const one=(env,t,s)=>env.DB.prepare('SELECT * FROM c WHERE type=?1 AND slug=?2').bind(t,s).first();

export const onRequest=async(ctx)=>{const{request,env}=ctx,waitUntil=p=>{try{ctx.waitUntil(p)}catch(e){}};
 if(!env.DB)return H('Chưa gắn database D1 với tên biến DB.',500);try{await init(env)}catch(e){console.error('init failed: '+(e&&e.message))}
 const u=new URL(request.url);let s=u.origin;let p=u.pathname.replace(/\/+$/,'')||'/';
 if(p.startsWith('/admin')){const ra=await admin(request,env,u,p,waitUntil);try{ra.headers.set('X-Robots-Tag','noindex, nofollow')}catch(e){}return ra}
 if(p.startsWith('/img/')){const r=await env.DB.prepare('SELECT * FROM im WHERE id=?1').bind(p.slice(5)).first();return r?new Response(Uint8Array.from(atob(r.d),c=>c.charCodeAt(0)),{headers:{'content-type':r.ct,'cache-control':'public,max-age=31536000,immutable'}}):H('',404)}
 if(p=='/contact/send')return new Response('Gone',{status:410,headers:{'content-type':'text/plain'}});
 const PB=x=>`CASE WHEN type IN ('product','industry','news') THEN substr(${x},1,3000)||CASE WHEN instr(${x},'/img/')>3000 THEN char(10)||substr(${x},instr(${x},'/img/'),40) ELSE '' END ELSE ${x} END`;
 const D={};for(const r of(await env.DB.prepare(`SELECT type,slug,vi_t,${PB('vi_b')} vi_b,en_t,${PB('en_b')} en_b,ts FROM c ORDER BY ts`).all()).results)(D[r.type]??=[]).push(r);D.news?.reverse();
 const SC=SEO((D.set||[]).find(r=>r.slug=='seo'));if(/^https:\/\/[a-z0-9.-]+$/i.test(SC.site)){if(request.method=='GET'&&u.hostname.endsWith('.pages.dev')&&u.host!=new URL(SC.site).host)return new Response(null,{status:301,headers:{Location:SC.site+u.pathname+u.search}});s=SC.site}
 if(p=='/robots.txt')return new Response(`User-agent: *\nAllow: /\nDisallow: /admin\nSitemap: ${s}/sitemap.xml`);
 if(p=='/sitemap.xml'){const ps=['/','/products','/industries','/news','/contact'];for(const t in RV)for(const r of D[t]||[])ps.push('/'+RV[t]+'/'+r.slug);const al=x=>['vi','en'].map(g=>`<xhtml:link rel="alternate" hreflang="${g}" href="${s}${U(g,x)}"/>`).join('')+`<xhtml:link rel="alternate" hreflang="x-default" href="${s}${U('vi',x)}"/>`;return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${ps.flatMap(x=>['vi','en'].map(g=>`<url><loc>${s}${U(g,x)}</loc>${al(x)}</url>`)).join('')}</urlset>`,{headers:{'content-type':'application/xml;charset=utf-8'}})}
 let l='vi';if(p=='/en'||p.startsWith('/en/')){l='en';p=p.slice(3)||'/'}
 const st=Object.fromEntries((D.set||[]).map(r=>[r.slug,r])),S=k=>{const r=st[k];return r&&(r[l+'_t']||r[l+'_b'])?[r[l+'_t'],r[l+'_b']]:DEF[k][l]},Nl=N[l],nm=r=>E(r[l+'_t']||r.vi_t);
 const lg=st.logo?pic(st.logo):'',fv=st.favicon?pic(st.favicon):'',logo=lg?`<img src="${E(lg)}" alt="SNS-VN" style="height:50px;display:block">`:'SNS-VN';
 const lst=(t,n=99)=>(D[t]||[]).slice(0,n).map(r=>`<li><a href="${U(l,'/'+RV[t]+'/'+r.slug)}">${nm(r)}</a></li>`).join('');
 const nt=LN(S('note')[1]).filter(x=>!IMG.test(x)).map(x=>`<div>${E(x)}</div>`).join('');
 const mi=(k,x)=>`<li><a href="${U(l,'/'+k)}">${Nl[k]}</a>${x?`<button class=sb type=button aria-label="${Nl[k]}"></button><ul>${x}</ul>`:''}</li>`;
 const au=q=>/^https?:/i.test(q)?q:s+q,ci=CI(st.cinfo),[ct,cb]=S('contact'),[,fb]=S('foot'),org={'@context':'https://schema.org','@type':'Organization',name:'SNS-VN',url:s,logo:lg?au(lg):undefined,telephone:ci.phone||undefined,email:ci.email||undefined,address:ci.address[l]?{'@type':'PostalAddress',streetAddress:ci.address[l],addressCountry:'VN'}:undefined};
const gtg=/^G-[A-Z0-9]{4,15}$/.test(SC.ga)?`<script async src="https://www.googletagmanager.com/gtag/js?id=${SC.ga}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${SC.ga}')</script>`:'',gsv=/^[\w-]{20,100}$/.test(SC.gsc)?`<meta name=google-site-verification content="${SC.gsc}">`:'';
 const P=(t,d,b,x={})=>H(`<!doctype html><html lang="${l}"><head><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>${E(x.tt||(t.length>55?t:t+' | SNS-VN'))}</title><meta name=description content="${E(d)}">${fv?`<link rel=icon href="${E(fv)}">`:''}<link rel=canonical href="${s}${U(l,p)}"><link rel=alternate hreflang=vi href="${s}${U('vi',p)}"><link rel=alternate hreflang=en href="${s}${U('en',p)}"><link rel=alternate hreflang=x-default href="${s}${U('vi',p)}"><meta property=og:title content="${E(x.tt||t)}"><meta property=og:description content="${E(d)}"><meta property=og:type content="${x.ty||'website'}"><meta property=og:url content="${s}${U(l,p)}"><meta property=og:site_name content="SNS-VN"><meta property=og:locale content="${l=='vi'?'vi_VN':'en_US'}"><meta property=og:locale:alternate content="${l=='vi'?'en_US':'vi_VN'}"><meta name=twitter:card content="${x.i?'summary_large_image':'summary'}"><meta name=robots content="index,follow,max-image-preview:large">${gsv}${(x.i||lg)?`<meta property=og:image content="${E(au(x.i||lg))}">`:''}<style>${CSS}</style><script type=application/ld+json>${JSON.stringify(x.ld||org).replace(/</g,'\\u003c')}</script>${gtg}</head><body><header><div class=w><a class=lg href="${U(l,'/')}">${logo}</a>${nt?`<div class=nt>${nt}</div>`:''}<button class=mb id=mb type=button aria-label=Menu aria-expanded=false><span></span><span></span><span></span></button><nav id=nv><ul>${mi('products',lst('product'))}${mi('industries',lst('industry'))}${mi('news',lst('news',10))}${mi('contact','')}<li><a class=lb href="${U(l=='vi'?'en':'vi',p)}">${Nl.lang}</a></li></ul></nav></div></header><main>${b}</main><footer><div class=w><div class=fg><div><div class=fh>${Nl.products}</div><ul>${lst('product')}</ul></div><div><div class=fh>${Nl.industries}</div><ul>${lst('industry')}</ul></div><div><div class=fh>${Nl.news}</div><ul>${lst('news',10)}</ul></div><div><div class=fh>${E(ct)}</div><div class=pl>${E(CR(ci,l).filter(x=>['pin','ph','ml'].includes(x.k)).map(x=>x.lb+': '+x.v).join('\n'))}</div></div></div><div class=fd><div class=lg style="margin-bottom:10px">${logo}</div>${E(NT(fb))}</div></div><div class=cp><div class=w>Copyright © 2026 SNS-VN. All rights reserved.</div></div></footer><script>(function(){var h=document.querySelector('header'),b=document.getElementById('mb');if(!b)return;b.onclick=function(){var o=h.classList.toggle('mo');b.setAttribute('aria-expanded',o);document.body.classList.toggle('nl',o)};document.querySelectorAll('nav .sb').forEach(function(x){x.onclick=function(){x.parentNode.classList.toggle('open')}})})()</script></body></html>`);
 const card=(k,r)=>{const i=pic(r);return`<a class=cd href="${U(l,'/'+k+'/'+r.slug)}">${i?`<img src="${E(i)}" alt="${nm(r)}" loading=lazy>`:'<div class=im></div>'}<h3>${nm(r)}</h3></a>`};
 const m=p.split('/').filter(Boolean),k=m[0];
 if(!m.length){const sl=[1,2,3].map(n=>{const r=(D.slide||[]).find(x=>x.slug=='s'+n),d=SLD[n-1],j=l=='vi'?0:1;return r&&(r.vi_t||r.en_t)?{t:r[l+'_t']||r.vi_t,b:txt(r[l+'_b']||r.vi_b,300),i:pic(r)}:{t:d[j],b:d[2+j],i:''}});
  const sec=(t,a)=>`<section${t=='industry'?' class=alt':''}><div class=w><h2>${Nl[a]}</h2><div class=gr>${(D[t]||[]).slice(0,10).map(r=>card(a,r)).join('')}</div></div></section>`;
  const tt=SC.ht[l]||DH[l].t,dd=SC.hd[l]||DH[l].d;
  return P(tt,dd,`<div class=hero>${sl.map((x,j)=>`<div class="sl${j?'':' on'}"><div class=w><div><h2>${E(x.t)}</h2><p>${E(x.b)}</p><a class=bt href="${U(l,['/products/mechanical-seals-for-pumps','/products/dry-gas-seals-for-compressors','/products/dry-gas-seal-support-systems-for-compressors'][j]||'/products')}">${Nl.more}</a></div>${x.i?`<img src="${E(x.i)}" alt="${E(x.t)}">`:''}</div></div>`).join('')}<div class=ct><div class=w><div class=dts>${sl.map((_,j)=>`<span class="dt${j?'':' on'}"></span>`).join('')}</div><div><button id=pv aria-label=prev>‹</button><button id=nx aria-label=next>›</button></div></div></div></div><section class=intro><div class=w><h1>${l=='vi'?'Phớt cơ khí Sino Seal tại Việt Nam':'Sinoseal Mechanical Seals in Vietnam'}</h1><p>${E(dd)}</p><p><a class=bt href="${U(l,'/contact')}">${l=='vi'?'Nhận báo giá':'Request a quote'}</a></p></div></section>${sec('product','products')}${sec('industry','industries')}${D.news?.length?`<section class=alt><div class=w><h2>${Nl.news}</h2><div class=gr>${D.news.slice(0,10).map(r=>card('news',r)).join('')}</div></div></section>`:''}<script>var i=0,s=document.querySelectorAll('.sl'),d=document.querySelectorAll('.dt'),t;function go(n){i=(n+s.length)%s.length;s.forEach(function(e,k){e.classList.toggle('on',k==i);d[k].classList.toggle('on',k==i)});clearInterval(t);t=setInterval(function(){go(i+1)},2000)}document.getElementById('pv').onclick=function(){go(i-1)};document.getElementById('nx').onclick=function(){go(i+1)};d.forEach(function(e,k){e.onclick=function(){go(k)}});go(0)</script>`,{tt,ld:[org,{'@context':'https://schema.org','@type':'WebSite',name:'SNS-VN',url:s+U(l,'/'),inLanguage:l}]})}
 if(R[k]){const rows=D[R[k]]||[];
  if(!m[1])return P(Nl[k],LD[l][k],`<section><div class=w><h1>${Nl[k]}</h1><div class=gr>${rows.map(r=>card(k,r)).join('')}</div></div></section>`);
  const r=rows.find(x=>x.slug==m[1]);
  if(r){const fr=await env.DB.prepare('SELECT * FROM c WHERE type=?1 AND slug=?2').bind(r.type,r.slug).first();if(fr)Object.assign(r,fr)}
  if(r&&l=='en'&&env.AI&&!LN(r.en_b).some(x=>!IMG.test(x))&&LN(r.vi_b).some(x=>!IMG.test(x))){const x=await tr(env,r.vi_b,'vi','en');if(x!=r.vi_b){r.en_b=x;await env.DB.prepare('UPDATE c SET en_b=?1 WHERE type=?2 AND slug=?3').bind(x,r.type,r.slug).run()}}
  if(r){const t=r[l+'_t']||r.vi_t,b=r[l+'_b']||r.vi_b||r.en_b,i=pic(r);
   return P(t,dsc(b),`<section><div class="w sd"><aside><h4 class=at>${Nl[k]}</h4><ul>${rows.map(x=>`<li><a class="${x==r?'on':''}" href="${U(l,'/'+k+'/'+x.slug)}">${nm(x)}</a></li>`).join('')}</ul></aside><article class="ar ax${k=='products'?'':' ix'}"><nav class=bc aria-label=breadcrumb><a href="${U(l,'/')}">${l=='vi'?'Trang chủ':'Home'}</a> › <a href="${U(l,'/'+k)}">${Nl[k]}</a></nav><h1>${E(t)}</h1>${k=='news'&&r.ts>1e12?`<p class=by>SNS-VN · ${new Date(r.ts).toISOString().slice(0,10)}</p>`:''}${img(b)?'':i?`<figure class=fi><img src="${E(i)}" alt="${E(t)}"></figure>`:''}${B(b,t,1,0,l=='vi'?'Mục lục':'Contents')}${k!='industries'?`<div class=cta><p><strong>${l=='vi'?'Cần tư vấn chọn phớt phù hợp cho thiết bị của bạn?':'Need help choosing the right seal for your equipment?'}</strong></p><p><a href="${U(l,'/contact')}">${l=='vi'?'Liên hệ SNS-VN để được báo giá':'Contact SNS-VN for a quote'}</a> · <a href="${U(l,'/products')}">${l=='vi'?'Xem các sản phẩm Sino Seal':'Browse Sinoseal products'}</a> · <a href="${U(l,'/news')}">${l=='vi'?'Bài viết kỹ thuật':'Technical articles'}</a></p></div>`:''}</article></div></section>`,{i,ty:k=='news'?'article':'website',ld:[{'@context':'https://schema.org','@type':k=='news'?'Article':k=='products'?'Product':'Service',[k=='news'?'headline':'name']:t,description:dsc(b),image:i?[au(i)]:undefined,url:s+U(l,p),inLanguage:l,...(k=='news'?{mainEntityOfPage:s+U(l,p),datePublished:r.ts>1e12?new Date(r.ts).toISOString():undefined,dateModified:r.ts>1e12?new Date(r.ts).toISOString():undefined,author:{'@type':'Organization',name:'SNS-VN'},publisher:{'@type':'Organization',name:'SNS-VN',logo:lg?{'@type':'ImageObject',url:au(lg)}:undefined}}:k=='industries'?{provider:{'@type':'Organization',name:'SNS-VN'}}:k=='products'?{brand:{'@type':'Brand',name:'Sinoseal'},manufacturer:{'@type':'Organization',name:'Sinoseal Holding'}}:{})},...VO(b,t,r),{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[[l=='vi'?'Trang chủ':'Home','/'],[Nl[k],'/'+k],[t,p]].map((x,j)=>({'@type':'ListItem',position:j+1,name:x[0],item:s+U(l,x[1])}))}]})}}
 if(k=='about'||k=='contact'){const A=st.about;if(l=='en'&&env.AI&&A&&LN(A.vi_b).some(x=>!IMG.test(x))&&!LN(A.en_b).some(x=>!IMG.test(x))){const x=await tr(env,A.vi_b,'vi','en');if(x!=A.vi_b){A.en_b=x;await env.DB.prepare('UPDATE c SET en_b=?1 WHERE type=?2 AND slug=?3').bind(x,'set','about').run()}}const[at,ab]=S('about'),[t]=S('contact'),V=l=='vi',rw=CR(ci,l),mp=/^https:\/\/(www\.google\.com\/maps\/embed|maps\.google\.com)/.test(ci.map);
  return P(t,dsc(ab)||t,`<div class=pgh><div class=w><h1>${E(t)}</h1><p>${V?'Chúng tôi sẵn sàng tư vấn giải pháp làm kín phù hợp với thiết bị của bạn.':'We are ready to advise on the sealing solution that fits your equipment.'}</p></div></div><section style="padding-top:0"><div class=w><div class=cg>${rw.map(r=>`<div class=cc><i>${r.ic}</i><h4>${E(r.lb)}</h4>${r.hr?`<a href="${E(r.hr)}">${E(r.v)}</a>`:`<p>${E(r.v)}</p>`}</div>`).join('')}</div></div></section><section><div class="w ar"><h2>${E(at)}</h2>${B(ab)}</div></section><section class=alt id=form><div class="w cw"><div><h2>${V?'Liên hệ qua email':'Contact us by email'}</h2><p>${V?'Vui lòng gửi yêu cầu báo giá hoặc câu hỏi kỹ thuật qua email, kèm thông số vận hành nếu có: chất lỏng, áp suất, nhiệt độ, tốc độ, kích thước trục.':'Please send quotation requests or technical questions by email, with operating data if available: fluid, pressure, temperature, speed and shaft size.'}</p>${ci.email?`<p style="margin-top:22px"><a class=bt href="mailto:${E(ci.email)}?subject=${encodeURIComponent(V?'Yêu cầu báo giá / tư vấn kỹ thuật':'Quotation / technical enquiry')}">${E(ci.email)}</a></p>`:''}</div><div class=mp>${mp?`<iframe src="${E(ci.map)}" loading=lazy referrerpolicy=no-referrer-when-downgrade></iframe>`:''}</div></div></section>`)}
 return H('Not found',404)};

const ADMCSS=`:root{--b:#0b5cb5;--n:#0a2f55;--bg:#f3f6fa;--bd:#e2e8f0;--mt:#64748b}*{box-sizing:border-box}body{margin:0;font:15px/1.55 Inter,"Segoe UI",Arial,sans-serif;background:var(--bg);color:#0f172a;display:flex;min-height:100vh}a{color:var(--b)}
.sb{width:260px;flex:none;background:linear-gradient(180deg,#0a2f55,#071d36);color:#cbd5e1;display:flex;flex-direction:column;position:sticky;top:0;height:100vh;padding:20px 14px}.br{font:800 24px Arial;color:#fff;padding:6px 10px 16px}.br small{display:block;font:600 11px Arial;letter-spacing:3px;color:#7da6d4;margin-top:2px}
.sb nav{flex:1;overflow:auto}.sb h6{margin:18px 10px 6px;font-size:11px;letter-spacing:1.6px;color:#7da6d4;text-transform:uppercase}.sb a{display:flex;gap:10px;align-items:center;padding:10px 12px;border-radius:10px;color:#cbd5e1;text-decoration:none;font-weight:500}.sb a:hover{background:rgba(255,255,255,.08);color:#fff}.sb a.on{background:var(--b);color:#fff}.sb svg{width:18px;height:18px;flex:none}.badge{margin-left:auto;background:#ef4444;color:#fff;border-radius:99px;font-size:11px;padding:1px 8px}
.sbf{border-top:1px solid rgba(255,255,255,.12);padding-top:10px;font-size:14px}main{flex:1;min-width:0}.tp{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:16px 28px;background:#fff;border-bottom:1px solid var(--bd);position:sticky;top:0;z-index:5}.tp h1{margin:0;font-size:20px}
.seg{display:inline-flex;background:#eef2f7;border-radius:10px;padding:3px}.seg a{padding:6px 14px;border-radius:8px;color:var(--mt);text-decoration:none;font-weight:600;font-size:13px}.seg a.on{background:#fff;color:var(--b);box-shadow:0 1px 3px rgba(0,0,0,.12)}
.ct{padding:24px 28px;max-width:1300px}.card{background:#fff;border:1px solid var(--bd);border-radius:14px;padding:20px;box-shadow:0 1px 2px rgba(15,23,42,.04)}.card h3{margin:0 0 10px;font-size:16px}.mt{color:var(--mt)}
.grid4{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:16px;margin-bottom:20px}.stat{text-decoration:none;color:inherit;transition:.15s}.stat:hover{box-shadow:0 8px 24px rgba(11,92,181,.15);transform:translateY(-2px)}.stat b{display:block;font-size:32px;color:var(--n);line-height:1.1}.stat span{color:var(--mt)}
.two{display:grid;grid-template-columns:340px 1fr;gap:20px;align-items:start}.two2{display:grid;grid-template-columns:1fr 1fr;gap:20px}.lh{display:flex;justify-content:space-between;align-items:center}
.li{max-height:68vh;overflow:auto;margin:10px -6px 0}.li a{display:flex;justify-content:space-between;gap:8px;padding:10px;border-radius:10px;text-decoration:none;color:#0f172a}.li a:hover{background:#f1f5f9}.li a.on{background:#e8f1fb;color:var(--b);font-weight:600}.li small{color:var(--mt)}
label{display:block;font-weight:600;margin:14px 0 6px;font-size:13px;color:#334155}input,textarea,select{width:100%;padding:11px 12px;border:1px solid #cbd5e1;border-radius:10px;font:inherit;background:#fff}input:focus,textarea:focus,select:focus{outline:3px solid #bfdbfe;border-color:var(--b)}input[readonly]{background:#f1f5f9}textarea{min-height:340px;resize:vertical;font-family:ui-monospace,Consolas,monospace;font-size:14px;line-height:1.6}
.btn{display:inline-flex;gap:8px;align-items:center;justify-content:center;border:0;background:var(--b);color:#fff;padding:10px 18px;border-radius:10px;font-weight:600;cursor:pointer;text-decoration:none;font-size:14px;width:auto}.btn:hover{background:var(--n)}.btn.g{background:#eef2f7;color:#334155}.btn.g:hover{background:#e2e8f0}.btn.d{background:#fee2e2;color:#b91c1c}.btn.d:hover{background:#fecaca}
.tl{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0}.tl button{padding:6px 12px;border:1px solid var(--bd);background:#fff;border-radius:8px;cursor:pointer;font-weight:600;color:#334155}.tl button:hover{background:#f1f5f9}
.hint{background:#f8fafc;border:1px dashed #cbd5e1;border-radius:10px;padding:10px 12px;color:var(--mt);font-size:13px;margin:12px 0}.imgs{display:flex;gap:10px;flex-wrap:wrap;margin-top:10px}.imgs .im{width:150px;background:#f8fafc;border:1px solid var(--bd);border-radius:10px;padding:6px}.imgs img{width:100%;height:84px;object-fit:contain;border-radius:6px;background:#fff}.imgs select{margin-top:6px;padding:5px 6px;font-size:13px}.toast{background:#e7f7ee;border:1px solid #b6e5c8;color:#14663a;padding:12px 16px;border-radius:10px;margin-bottom:16px;font-weight:600}
.fg2{display:grid;grid-template-columns:1fr 1fr;gap:0 18px}.qa{display:flex;gap:10px;flex-wrap:wrap}.act{display:flex;gap:10px;margin-top:18px;align-items:center}.msg{margin-bottom:14px}.msg.new{border-left:4px solid var(--b)}.mh{display:flex;justify-content:space-between;gap:10px}.search{margin-top:10px}.sk{list-style:none;padding:0;margin:10px 0}.sk li{display:flex;gap:10px;padding:7px 0;border-bottom:1px solid #f1f5f9}.sk b{width:20px;flex:none}.sk .ok b{color:#16a34a}.sk .wn b{color:#c2410c}details summary{cursor:pointer;font-weight:600;color:var(--b);margin:12px 0}.sl{max-height:380px;overflow:auto;border:1px solid var(--bd);border-radius:10px}.sl>div{padding:10px 12px;border-bottom:1px solid #f1f5f9}.sl>div:last-child{border:0}.sl small{display:block;color:#c2410c}.bk{display:flex;gap:10px;flex-wrap:wrap;margin:12px 0}
.lgn{display:grid;place-items:center;min-height:100vh;background:linear-gradient(135deg,#0a2f55,#0b5cb5)}.lgc{width:340px;padding:28px}.lgc .br{color:var(--n);padding-left:0}
@media(max-width:900px){body{display:block}.sb{position:static;width:auto;height:auto}.two,.two2,.fg2{grid-template-columns:1fr}.ct,.tp{padding:16px}}`;
const ADMJS=String.raw`function fl(v){v=v.toLowerCase();document.querySelectorAll('.li a').forEach(function(a){a.style.display=a.textContent.toLowerCase().indexOf(v)>-1?'':'none'})}
function ins(p){var a=document.querySelector('[name=b]'),s=a.selectionStart,t=a.value,ls=t.lastIndexOf('\n',s-1)+1;a.value=t.slice(0,ls)+p+t.slice(ls);a.focus();a.selectionStart=a.selectionEnd=s+p.length;pv()}
function pv(){var a=document.querySelector('[name=b]'),o=document.getElementById('imgs');if(!a||!o)return;o.innerHTML='';var IM=/^(\/img\/\w+|https?:\/\/[^\s|]+\.(png|jpe?g|webp|gif|svg)(\?[^\s|]*)?)(\|([smlf]))?$/i,L=a.value.split('\n');L.forEach(function(l,i){var m=l.trim().match(IM);if(!m)return;var u=m[1],z=m[5]||'',w=document.createElement('div');w.className='im';var im=document.createElement('img');im.src=u;var s=document.createElement('select');[['','Kích thước: vừa (mặc định)'],['s','Nhỏ'],['m','Vừa'],['l','Lớn'],['f','Toàn chiều rộng']].forEach(function(p){var op=document.createElement('option');op.value=p[0];op.textContent=p[1];if(p[0]==z)op.selected=true;s.appendChild(op)});s.onchange=function(){L[i]=u+(s.value?'|'+s.value:'');a.value=L.join('\n')};w.appendChild(im);w.appendChild(s);o.appendChild(w)})}
async function up(n){var f=n.files[0];if(!f)return;var im=await createImageBitmap(f),k=Math.min(1,1200/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);var d=c.toDataURL(f.type=='image/png'?'image/png':'image/jpeg',.82);if(d.length>1.9e6)d=c.toDataURL('image/jpeg',.7);var r=await fetch('/admin/up',{method:'POST',body:d}),x=await r.text();if(!r.ok){alert(x);return}var a=document.querySelector('[name=b]'),t=a.value;if(n.dataset.one)t=t.split('\n').filter(function(l){return !/^\/img\//.test(l.trim())}).join('\n').trim();a.value=x+(t?'\n\n'+t:'');pv()}
function wr(a,b){var t=document.querySelector('[name=b]'),s=t.selectionStart,e=t.selectionEnd,v=t.value;t.value=v.slice(0,s)+a+(v.slice(s,e)||'văn bản')+b+v.slice(e);t.focus();pv()}
function vid(){var u=prompt('Dán link video YouTube (hoặc link file .mp4)');if(!u)return;u=u.trim();var a=document.querySelector('[name=b]'),s=a.selectionStart,v=a.value,ls=v.lastIndexOf('\n',s-1)+1;a.value=v.slice(0,ls)+u+'\n\n'+v.slice(ls);a.focus();pv()}
function lk(){var u=prompt('Dán liên kết (https://...)');if(!u)return;var t=document.querySelector('[name=b]'),s=t.selectionStart,e=t.selectionEnd,v=t.value,x=v.slice(s,e)||'xem thêm';t.value=v.slice(0,s)+'['+x+']('+u+')'+v.slice(e);t.focus()}
function prv(){var d=document.getElementById('prv'),a=document.querySelector('[name=b]');d.style.display='block';fetch('/admin/preview',{method:'POST',body:a.value}).then(function(r){return r.text()}).then(function(h){document.getElementById('pf').srcdoc=h})}
function w2m(h){var d=new DOMParser().parseFromString(h,'text/html'),o=[];
function inl(n){var s='';n.childNodes.forEach(function(c){if(c.nodeType==3){s+=c.textContent.replace(/[\s\u00a0]+/g,' ')}else if(c.nodeType==1){var t=c.tagName,st=(c.getAttribute('style')||'').toLowerCase(),x=inl(c),y=x.trim();if(!y){s+=x;return}if(t=='A'&&/^https?:/.test(c.href||''))y='['+y+']('+c.href+')';else if((t=='B'||t=='STRONG'||/font-weight:\s*(bold|[6-9]00)/.test(st))&&!/^\*\*.*\*\*$/.test(y))y='**'+y+'**';else if((t=='I'||t=='EM'||/font-style:\s*italic/.test(st))&&!/^\*.*\*$/.test(y))y='*'+y+'*';s+=(/^\s/.test(x)?' ':'')+y+(/\s$/.test(x)?' ':'')}});return s}
function blk(n){n.childNodes.forEach(function(c){if(c.nodeType!=1)return;var t=c.tagName,x;
if(/^H[1-6]$/.test(t)){x=inl(c).replace(/\*/g,'').trim();if(x)o.push((t=='H1'||t=='H2'?'## ':'### ')+x)}
else if(t=='P'||(t=='DIV'&&!c.querySelector('p,div,ul,ol,table,h1,h2,h3,h4'))){x=inl(c).trim();if(/MsoListParagraph/.test(c.className||'')||/mso-list/.test(c.getAttribute('style')||'')){if(/^[\u00b7\u2022\u00a7o\-\u2013]\s/.test(x))x='- '+x.replace(/^[\u00b7\u2022\u00a7o\-\u2013]\s*/,'')}else if(/^\*\*[^*]+\*\*$/.test(x)&&x.length<110&&!/[.:]\*\*$/.test(x))x='### '+x.replace(/\*/g,'');if(x)o.push(x)}
else if(t=='UL'||t=='OL'){c.querySelectorAll('li').forEach(function(l){var y=inl(l).trim();if(y)o.push((t=='OL'?'':'- ')+y)})}
else if(t=='TABLE'){c.querySelectorAll('tr').forEach(function(r){var y=[].map.call(r.cells,function(k){return inl(k).trim()}).join(' | ');if(y.replace(/[| ]/g,''))o.push(y)})}
else if(t!='IMG'&&t!='STYLE'&&t!='SCRIPT')blk(c)})}
blk(d.body);return o.join('\n')}
function trn(ty,sl,lg){var t=document.getElementById('trs');if(!t){t=document.createElement('div');t.id='trs';t.className='toast';document.querySelector('.ct').prepend(t)}t.style.background='';t.textContent='Đang dịch sang '+(lg=='vi'?'English':'Tiếng Việt')+'... (khoảng 10-30 giây, bạn có thể tiếp tục làm việc)';var f=new FormData();f.append('type',ty);f.append('slug',sl);f.append('lang',lg);return fetch('/admin/translate',{method:'POST',body:f}).then(function(r){return r.json()}).then(function(j){t.textContent=j.ok?'✓ Đã lưu và dịch xong. Tải lại trang (F5) để xem bản dịch.':'⚠ Chưa dịch được (có thể hết hạn mức AI hôm nay). Bấm "Dịch lại" để thử lại sau.';if(!j.ok)t.style.background='#fff7ed';return j.ok}).catch(function(){t.textContent='⚠ Lỗi kết nối khi dịch. Bấm "Dịch lại" để thử lại.';t.style.background='#fff7ed';return false})}
async function bulk(){var b=document.getElementById('bk'),n=0;b.disabled=true;for(var i=0;i<ST.length;i++){b.textContent='Đang dịch '+(i+1)+'/'+ST.length+'...';if(await trn(ST[i][0],ST[i][1],'vi'))n++}b.textContent='Hoàn tất: '+n+'/'+ST.length+' bài. Tải lại trang để xem.'}
window.addEventListener('load',function(){pv();var a=document.querySelector('[name=b]');if(a){a.addEventListener('input',pv);a.addEventListener('paste',function(e){var h=e.clipboardData.getData('text/html');if(h&&/<(p|h[1-6]|li|b|strong|table|span)[ >]/i.test(h)){e.preventDefault();var m=w2m(h),s=a.selectionStart;a.value=a.value.slice(0,s)+m+a.value.slice(a.selectionEnd);a.selectionStart=a.selectionEnd=s+m.length;pv()}})}})`;
const tx=b=>LN(b).filter(x=>!IMG.test(x)).length,ims=b=>LN(b).filter(x=>IMG.test(x)).map(x=>x.split('|')[0]).sort().join(',');
const stale=r=>{const a=tx(r.vi_b);if(!a)return false;const e=tx(r.en_b);return !e||ims(r.vi_b)!=ims(r.en_b)||Math.abs(a-e)>Math.max(3,a*.4)};
const TYPES=['product','industry','news','set','slide'];
const TB={dash:['Tổng quan','grid'],product:['Sản phẩm','box','product'],industry:['Ứng dụng (Industries)','fac','industry'],news:['Tin tức','file','news'],us:['Giới thiệu công ty','info','set',['about']],contact:['Thông tin liên hệ','ph'],slide:['Banner trang chủ','img','slide',['s1','s2','s3']],brand:['Logo, Favicon, Chân trang','set2','set',['logo','favicon','note','foot']],inbox:['Hộp thư khách hàng','inb']};
const FL={s1:'Banner 1',s2:'Banner 2',s3:'Banner 3',about:'Giới thiệu công ty',logo:'Logo (chỉ cần ảnh)',favicon:'Favicon (chỉ cần ảnh)',note:'Ghi chú cạnh logo (mỗi dòng 1 ghi chú)',foot:'Mô tả chân trang'};
async function seoPanel(env,u,ar,lg){
 const sc=SEO(await one(env,'set','seo')),ci=CI(await one(env,'set','cinfo')),
  fs=Object.fromEntries((await env.DB.prepare("SELECT slug,vi_b,en_b FROM c WHERE type='set' AND slug IN ('logo','favicon')").all()).results.map(r=>[r.slug,r])),has=k=>!!(fs[k]&&pic(fs[k])),
  T={vi:sc.ht.vi||DH.vi.t,en:sc.ht.en||DH.en.t},Dd={vi:sc.hd.vi||DH.vi.d,en:sc.hd.en||DH.en.d},
  ck=[[u.protocol=='https:','Website dùng HTTPS','Google chỉ ưu tiên các trang HTTPS.'],
   [!!sc.site,'Đã khai báo tên miền chính','Điền ô “Tên miền chính” ở form bên dưới (ví dụ https://sns-vn.com). Khi đó địa chỉ sns-vn.pages.dev tự chuyển về tên miền chính, tránh Google coi là hai website trùng nội dung.'],
   [T.vi.length>=15&&T.vi.length<=60&&T.en.length<=60,'Tiêu đề trang chủ có độ dài hợp lý (tối đa 60 ký tự)','Sửa ở form bên dưới.'],
   [Dd.vi.length>=70&&Dd.vi.length<=160&&Dd.en.length>=70&&Dd.en.length<=160,'Mô tả trang chủ dài 70–160 ký tự (cả hai ngôn ngữ)','Sửa ở form bên dưới.'],
   [!!sc.gsc,'Đã có mã xác minh Google Search Console','Cần để gửi sitemap và theo dõi từ khóa. Xem hướng dẫn trong form bên dưới.'],
   [!!sc.ga,'Đã gắn Google Analytics 4 (không bắt buộc)','Giúp xem số lượt truy cập. Điền mã dạng G-XXXXXXXXXX nếu có.'],
   [has('logo'),'Đã có logo','Tải logo ở mục “Logo, Favicon, Chân trang”.'],
   [has('favicon'),'Đã có favicon (biểu tượng trên tab trình duyệt)','Tải favicon ở mục “Logo, Favicon, Chân trang”.'],
   [!!ci.address.vi&&!!(ci.phone||ci.hotline)&&!!ci.email,'Thông tin liên hệ đầy đủ (địa chỉ, điện thoại, email)','Điền ở mục “Thông tin liên hệ”; Google dùng các thông tin này để hiểu doanh nghiệp.']],
  okS=ck.filter(x=>x[0]).length,dup={};
 ar.forEach(r=>{const x=(r.vi_t||'').trim().toLowerCase();if(x)(dup[x]??=[]).push(r)});
 const iss=[];
 ar.forEach(r=>{const is=[],x=(r.vi_t||'').trim(),w=wc(r.vi_b),mn=r.type=='news'?250:120;
  if(!x)is.push('Thiếu tiêu đề');else{if(x.length>65)is.push('Tiêu đề dài '+x.length+' ký tự (nên dưới 65 để Google không cắt)');if(r.type=='news'&&x.length<15)is.push('Tiêu đề quá ngắn')}
  if(!img(r.vi_b)&&!img(r.en_b))is.push('Chưa có ảnh đại diện');
  if(w<mn)is.push('Nội dung ngắn ('+w+' từ, nên từ '+mn+' từ)');
  if(w>=250&&!LN(r.vi_b).some(y=>y.startsWith('## ')))is.push('Bài dài nhưng chưa có tiêu đề phụ (dòng bắt đầu bằng ##)');
  if(!(r.en_t||'').trim())is.push('Chưa có tiêu đề tiếng Anh');
  if(stale(r))is.push('Bản tiếng Anh thiếu hoặc cũ (bấm “Dịch lại”)');
  if(x&&dup[x.toLowerCase()].length>1)is.push('Trùng tiêu đề với mục khác');
  if(/^(?=.*\d)[a-z0-9]{7,9}$/.test(r.slug))is.push('Đường dẫn là mã ngẫu nhiên, nên đổi thành từ khóa');
  if(is.length)iss.push({r,is})});
 iss.sort((a,b)=>b.is.length-a.is.length);
 const TY={product:'Sản phẩm',industry:'Ứng dụng',news:'Tin tức'},ct=(n,m)=>`${n} ký tự (${m})`,
  cn=(v,m)=>`oninput="this.nextElementSibling.textContent=this.value.length+' ký tự (${m})'"`;
 return `<div class=card style="margin-top:20px"><h3>Sức khỏe SEO</h3><p class=mt>Cấu hình website: <b>${okS}/${ck.length}</b> mục đạt · Nội dung: <b>${ar.length-iss.length}/${ar.length}</b> mục không có cảnh báo</p>
<ul class=sk>${ck.map(x=>`<li class="${x[0]?'ok':'wn'}"><b>${x[0]?'✓':'⚠'}</b><span>${x[1]}${x[0]||!x[2]?'':`<br><small class=mt>${x[2]}</small>`}</span></li>`).join('')}</ul>
<div class=hint>Đã có sẵn và tự động cập nhật: sitemap.xml (tiếng Việt và tiếng Anh, kèm hreflang), robots.txt, thẻ canonical, hreflang, Open Graph (chia sẻ Facebook/Zalo), dữ liệu có cấu trúc JSON-LD (Organization, Article, BreadcrumbList), tiêu đề h1/h2/h3 đúng thứ tự, mô tả riêng cho từng trang, ảnh tải chậm (lazy-load), trang quản trị được chặn index.</div>
${iss.length?`<details><summary>Xem ${iss.length} mục cần cải thiện</summary><div class=sl>${iss.map(({r,is})=>`<div><a href="/admin?s=${r.type}&lang=${lg}&e=${E(r.slug)}"><b>${E(r.vi_t||r.slug)}</b></a> <span class=mt>(${TY[r.type]})</span>${is.map(y=>`<small>• ${E(y)}</small>`).join('')}</div>`).join('')}</div></details>`:'<p>✓ Tất cả bài viết, sản phẩm, ứng dụng đều đạt các kiểm tra cơ bản.</p>'}
<div class=bk><a class="btn g" href="/sitemap.xml" target=_blank>Xem sitemap.xml</a><a class="btn g" href="/robots.txt" target=_blank>Xem robots.txt</a><a class="btn g" href="https://search.google.com/search-console" target=_blank rel=noopener>Google Search Console</a><a class="btn g" href="https://search.google.com/test/rich-results" target=_blank rel=noopener>Kiểm tra dữ liệu cấu trúc</a><a class="btn g" href="https://pagespeed.web.dev/" target=_blank rel=noopener>Đo tốc độ trang</a></div></div>
<form class=card style="margin-top:20px" method=post action=/admin/saveseo><input type=hidden name=lang value="${lg}"><input type=hidden name=s value=dash><h3>Cài đặt SEO trang chủ và công cụ Google</h3>
<label>Tên miền chính (bắt đầu bằng https://)</label><input name=site value="${E(sc.site)}" placeholder="https://sns-vn.com">
<div class=fg2><div><label>Tiêu đề trang chủ – Tiếng Việt</label><input name=ht_vi value="${E(sc.ht.vi)}" placeholder="${E(DH.vi.t)}" ${cn(0,'nên tối đa 60')}><small class=mt>${ct(T.vi.length,'nên tối đa 60')}</small></div>
<div><label>Tiêu đề trang chủ – English</label><input name=ht_en value="${E(sc.ht.en)}" placeholder="${E(DH.en.t)}" ${cn(0,'nên tối đa 60')}><small class=mt>${ct(T.en.length,'nên tối đa 60')}</small></div>
<div><label>Mô tả trang chủ – Tiếng Việt</label><textarea name=hd_vi style="min-height:84px;font-family:inherit" placeholder="${E(DH.vi.d)}" ${cn(0,'nên 120–160')}>${E(sc.hd.vi)}</textarea><small class=mt>${ct(Dd.vi.length,'nên 120–160')}</small></div>
<div><label>Mô tả trang chủ – English</label><textarea name=hd_en style="min-height:84px;font-family:inherit" placeholder="${E(DH.en.d)}" ${cn(0,'nên 120–160')}>${E(sc.hd.en)}</textarea><small class=mt>${ct(Dd.en.length,'nên 120–160')}</small></div>
<div><label>Mã xác minh Google Search Console</label><input name=gsc value="${E(sc.gsc)}" placeholder="Dán cả thẻ meta hoặc chỉ phần mã"></div>
<div><label>Google Analytics 4 (G-XXXXXXXXXX)</label><input name=ga value="${E(sc.ga)}" placeholder="G-XXXXXXXXXX"></div></div>
<div class=hint>Để trống tiêu đề và mô tả thì hệ thống dùng nội dung mặc định (hiển thị mờ trong ô). Mã Search Console: vào search.google.com/search-console, thêm website, chọn xác minh bằng “Thẻ HTML”, sao chép thẻ meta dán vào đây, bấm Lưu rồi quay lại Google bấm Xác minh. Sau đó gửi địa chỉ sitemap.xml trong mục Sơ đồ trang web.</div><div class=act><button class=btn>Lưu cài đặt SEO</button></div></form>
<div class=card style="margin-top:20px"><h3>Sao lưu và khôi phục dữ liệu</h3><p class=mt>Toàn bộ bài viết, sản phẩm, hình ảnh, banner, thông tin liên hệ và tin nhắn nằm trong cơ sở dữ liệu Cloudflare D1, không nằm trong file trên GitHub. Hãy tải bản sao lưu sau mỗi đợt chỉnh sửa lớn và cất file ở nơi an toàn (máy tính, Google Drive).</p>
<div class=bk><a class=btn href="/admin/backup?part=content">⬇ Tải sao lưu nội dung</a><a class="btn g" href="/admin/backup?part=img">⬇ Tải sao lưu hình ảnh</a></div>
<form method=post action=/admin/restore enctype=multipart/form-data onsubmit="return confirm('Khôi phục sẽ ghi đè các mục có cùng đường dẫn bằng dữ liệu trong file. Tiếp tục?')"><input type=hidden name=lang value="${lg}"><label>Khôi phục từ file sao lưu (.json)</label><input type=file name=file accept=".json,application/json" required><div class=act><button class="btn d">Khôi phục</button></div></form></div>`}
async function admin(req,env,u,p,wu){wu=wu||(x=>x);
 const pw=env.ADMIN_PASSWORD;if(!pw)return H('Hãy tạo biến ADMIN_PASSWORD trong Cloudflare.');
 const tok=await sha(pw+'sns-vn'),ok=(req.headers.get('Cookie')||'').includes('t='+tok),go=x=>new Response(null,{status:302,headers:{Location:x}});
 if(p=='/admin/logout')return new Response(null,{status:302,headers:{Location:'/admin','Set-Cookie':'t=;Path=/;Max-Age=0'}});
 if(p=='/admin/login'&&req.method=='POST'){const f=await req.formData();return f.get('p')==pw?new Response(null,{status:302,headers:{Location:'/admin','Set-Cookie':`t=${tok};Path=/;HttpOnly;Secure;SameSite=Strict;Max-Age=2592000`}}):go('/admin?bad=1')}
 if(!ok)return H(`<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>SNS-VN Admin</title><style>${ADMCSS}</style><body class=lgn><form class="card lgc" method=post action=/admin/login><div class=br>SNS-VN<small>ADMIN</small></div>${u.searchParams.get('bad')?'<div class=toast style="background:#fee2e2;border-color:#fecaca;color:#b91c1c">Sai mật khẩu</div>':''}<label>Mật khẩu</label><input type=password name=p autofocus placeholder="Nhập mật khẩu quản trị"><br><br><button class=btn style="width:100%">Đăng nhập</button></form>`);
 if(p=='/admin/up'&&req.method=='POST'){const d=await req.text(),m=d.match(/^data:(image\/[a-z+.-]+);base64,([A-Za-z0-9+\/=]+)$/);if(!m||d.length>1.95e6)return new Response('Ảnh quá lớn hoặc sai định dạng',{status:400});const id=crypto.randomUUID().replace(/-/g,'').slice(0,12);await env.DB.prepare('INSERT INTO im VALUES(?1,?2,?3)').bind(id,m[1],m[2]).run();return new Response('/img/'+id)}
 if(p=='/admin/preview'&&req.method=='POST'){const t=await req.text();return H(`<!doctype html><meta charset=utf-8><style>${CSS}</style><div class="w ar ax" style="padding:16px 8px">${B(t,'',1,1)}</div>`)}
 if(p=='/admin/backup'){const pt=u.searchParams.get('part')=='img'?'img':'content',dd=new Date().toISOString().slice(0,10).replace(/-/g,''),o={app:'sns-vn',v:1,part:pt,at:new Date().toISOString()};
  if(pt=='content'){o.c=(await env.DB.prepare('SELECT * FROM c').all()).results;o.msg=(await env.DB.prepare('SELECT * FROM msg').all()).results}
  else{const ids=(await env.DB.prepare('SELECT id FROM im').all()).results.map(r=>r.id);o.im=[];for(let i=0;i<ids.length;i+=8){const c=ids.slice(i,i+8);o.im.push(...(await env.DB.prepare(`SELECT * FROM im WHERE id IN (${c.map(()=>'?').join(',')})`).bind(...c).all()).results)}}
  return new Response(JSON.stringify(o),{headers:{'content-type':'application/json;charset=utf-8','content-disposition':`attachment; filename="sns-vn-${pt=='img'?'hinh-anh':'noi-dung'}-${dd}.json"`,'cache-control':'no-store'}})}
 if(req.method=='POST'){const f=await req.formData(),g=n=>(f.get(n)||'').trim(),lg=g('lang')=='en'?'en':'vi',tb=g('s'),to='/admin?s='+tb+'&lang='+lg;
  if(p=='/admin/msg'){const id=+g('id');if(g('a')=='del')await env.DB.prepare('DELETE FROM msg WHERE id=?1').bind(id).run();else await env.DB.prepare('UPDATE msg SET seen=?2 WHERE id=?1').bind(id,g('a')=='seen'?1:0).run();return go('/admin?s=inbox')}
  if(p=='/admin/savec'){const o=lg=='vi'?'en':'vi',cur=CI(await one(env,'set','cinfo')),mv=g('map'),mm=mv.match(/src=["']([^"']+)["']/),mu=(mm?mm[1]:mv).trim();
   const nj={...cur,phone:g('phone'),hotline:g('hotline'),email:g('email'),website:g('website'),zalo:g('zalo'),map:/^https:\/\/(www\.google\.com\/maps\/embed|maps\.google\.com)/.test(mu)?mu:'',address:{...cur.address,[lg]:g('address')},hours:{...cur.hours,[lg]:g('hours')}};
   const put=j=>env.DB.prepare("INSERT OR REPLACE INTO c VALUES('set','cinfo','',?1,'','',0)").bind(JSON.stringify(j)).run();await put(nj);
   wu((async()=>{const A=g('address'),Hh=g('hours'),[a2,h2]=await Promise.all([tr(env,A,lg,o),tr(env,Hh,lg,o)]),c2=CI(await one(env,'set','cinfo'));if(a2)c2.address[o]=a2;if(h2)c2.hours[o]=h2;await put(c2)})());return go(to+'&ok=1')}
  if(p=='/admin/saveseo'){let sv=g('site');if(sv&&!/^https?:\/\//i.test(sv))sv='https://'+sv;try{sv=sv?new URL(sv).origin:''}catch(e){sv=''}if(!sv.startsWith('https://'))sv='';
   const gv=g('gsc'),gm=gv.match(/content=["']([^"']+)["']/),gc=(gm?gm[1]:gv).trim(),ga=g('ga').toUpperCase();
   const j={site:sv,ht:{vi:g('ht_vi'),en:g('ht_en')},hd:{vi:g('hd_vi'),en:g('hd_en')},gsc:/^[\w-]{20,100}$/.test(gc)?gc:'',ga:/^G-[A-Z0-9]{4,15}$/.test(ga)?ga:''};
   await env.DB.prepare("INSERT OR REPLACE INTO c VALUES('set','seo','',?1,'','',0)").bind(JSON.stringify(j)).run();return go('/admin?s=dash&lang='+lg+'&ok=1')}
  if(p=='/admin/restore'){const fl=f.get('file');let j;try{j=JSON.parse(await fl.text())}catch(e){return go('/admin?s=dash&lang='+lg+'&rs=x')}
   if(!j||j.app!='sns-vn')return go('/admin?s=dash&lang='+lg+'&rs=x');
   const q=s=>env.DB.prepare(s),S=x=>typeof x=='string'?x:'',N=x=>Number.isFinite(+x)?+x:0;let n=0,st=[];
   const flush=async z=>{if(st.length){await env.DB.batch(st);st=[]}};
   for(const r of j.c||[]){if(!r||!/^[a-z]{1,20}$/.test(r.type||'')||typeof r.slug!='string'||!r.slug)continue;st.push(q('INSERT OR REPLACE INTO c VALUES(?1,?2,?3,?4,?5,?6,?7)').bind(r.type,r.slug,S(r.vi_t),S(r.vi_b),S(r.en_t),S(r.en_b),N(r.ts)));n++;if(st.length>=60)await flush()}await flush();
   for(const r of j.msg||[]){if(!r||typeof r.body!='string')continue;st.push(q('INSERT OR REPLACE INTO msg(id,ts,name,phone,email,company,body,seen) VALUES(?1,?2,?3,?4,?5,?6,?7,?8)').bind(N(r.id)||null,N(r.ts),S(r.name),S(r.phone),S(r.email),S(r.company),r.body,N(r.seen)?1:0));n++;if(st.length>=60)await flush()}await flush();
   for(const r of j.im||[]){if(!r||!/^\w{1,64}$/.test(r.id||'')||!/^image\/[a-z+.-]+$/.test(r.ct||'')||typeof r.d!='string'||!/^[A-Za-z0-9+\/=\s]*$/.test(r.d))continue;st.push(q('INSERT OR REPLACE INTO im VALUES(?1,?2,?3)').bind(r.id,r.ct,r.d));n++;if(st.length>=6)await flush()}await flush();
   return go('/admin?s=dash&lang='+lg+'&rs='+n)}
  const ty=g('type');if(!TYPES.includes(ty))return go('/admin');
  if(p=='/admin/translate'){const sl=g('slug'),o=lg=='vi'?'en':'vi',r=await one(env,ty,sl),J=j=>new Response(JSON.stringify(j),{headers:{'content-type':'application/json'}});if(!r)return J({ok:false});
   const st_=r[lg+'_t']||'',sb=r[lg+'_b']||'',[x,y]=await Promise.all([tr(env,st_,lg,o),tr(env,sb,lg,o)]);if(LN(sb).some(z=>!IMG.test(z))&&y==sb)return J({ok:false});
   await env.DB.prepare(`UPDATE c SET ${o}_t=?1,${o}_b=?2 WHERE type=?3 AND slug=?4`).bind(x&&x!=st_?x:(r[o+'_t']||x),y,ty,sl).run();return J({ok:true})}
  if(p=='/admin/del'){await env.DB.prepare('DELETE FROM c WHERE type=?1 AND slug=?2').bind(ty,g('slug')).run();return go(to)}
  if(p=='/admin/save'){const o=lg=='vi'?'en':'vi',t=g('t'),b=g('b').replace(/\r/g,''),slug=SL(g('slug'))||Date.now().toString(36),old=(await one(env,ty,slug))||{},r=lg=='vi'?[t,b,old.en_t||'','']:[old.vi_t||'','',t,b];
   await env.DB.prepare('INSERT OR REPLACE INTO c VALUES(?1,?2,?3,?4,?5,?6,?7)').bind(ty,slug,...r,(ty=='news'&&/^\d{4}-\d\d-\d\d$/.test(g('dt'))&&Date.parse(g('dt')+'T08:00:00Z')<=Date.now()+864e5)?Date.parse(g('dt')+'T08:00:00Z'):(old.ts||Date.now())).run();
   return go(to+'&e='+slug+'&ok=1&tr=1')}
  return go('/admin')}
 const q=u.searchParams,k=TB[q.get('s')]?q.get('s'):'dash',lg=q.get('lang')=='en'?'en':'vi',vi=lg=='vi',[lb,icn,ty,fx]=TB[k],base='/admin?s='+k+'&lang='+lg,okb=q.get('ok')?(q.get('tr')?'<div class=toast id=trs>✓ Đã lưu.</div>':'<div class=toast>✓ Đã lưu thay đổi</div>'):'';
 const un=((await env.DB.prepare('SELECT COUNT(*) n FROM msg WHERE seen=0').first())||{}).n||0;
 const L2=vi?'Tiếng Việt':'English';
 let body='';
 if(k=='dash'){const cnt=Object.fromEntries((await env.DB.prepare("SELECT type,COUNT(*) n FROM c WHERE type IN ('product','industry','news') GROUP BY type").all()).results.map(r=>[r.type,r.n])),rc=(await env.DB.prepare('SELECT * FROM msg ORDER BY ts DESC LIMIT 5').all()).results,ar=(await env.DB.prepare("SELECT type,slug,vi_t,en_t,vi_b,en_b FROM c WHERE type IN ('product','industry','news')").all()).results,sr=ar.filter(stale);const sp=await seoPanel(env,u,ar,lg);
  body=`${okb}${q.get('rs')?(+q.get('rs')>0?`<div class=toast>✓ Đã khôi phục ${+q.get('rs')} mục dữ liệu</div>`:'<div class=toast style="background:#fee2e2;border-color:#fecaca;color:#b91c1c">File sao lưu không hợp lệ hoặc rỗng.</div>'):''}<div class=grid4>${[['Sản phẩm',cnt.product||0,'product'],['Ứng dụng',cnt.industry||0,'industry'],['Bài tin tức',cnt.news||0,'news'],['Tin nhắn chưa đọc',un,'inbox']].map(x=>`<a class="card stat" href="/admin?s=${x[2]}&lang=${lg}"><b>${x[1]}</b><span>${x[0]}</span></a>`).join('')}</div>
${sr.length?`<div class=card style="margin-bottom:20px"><h3>Bản dịch tiếng Anh cần cập nhật</h3><p class=mt>Có <b>${sr.length}</b> bài mà bản tiếng Anh đang cũ hoặc thiếu so với bản tiếng Việt (ví dụ sau khi bạn sửa nội dung tiếng Việt).</p><button class=btn id=bk onclick="bulk()">Dịch lại ${sr.length} bài sang English</button><script>var ST=${JSON.stringify(sr.map(r=>[r.type,r.slug])).replace(/</g,'\\u003c')}</script></div>`:''}<div class=two2><div class=card><h3>Truy cập nhanh</h3><div class=qa><a class=btn href="/admin?s=product&lang=${lg}">+ Thêm sản phẩm</a><a class=btn href="/admin?s=news&lang=${lg}">+ Viết bài tin tức</a><a class="btn g" href="/admin?s=slide&lang=${lg}">Đổi banner</a><a class="btn g" href="/admin?s=contact&lang=${lg}">Sửa thông tin liên hệ</a><a class="btn g" href="/" target=_blank>Xem website</a></div><div class=hint>Mẹo: soạn nội dung bằng một ngôn ngữ, hệ thống tự dịch sang ngôn ngữ còn lại khi bấm Lưu.</div></div>
<div class=card><h3>Tin nhắn mới nhất</h3>${rc.length?rc.map(m=>`<p style="margin:0 0 10px"><b>${E(m.name)}</b> <span class=mt>${E(m.phone||m.email||'')}</span><br><span class=mt>${E(m.body.slice(0,90))}</span></p>`).join(''):'<p class=mt>Chưa có tin nhắn nào từ form Liên hệ.</p>'}<a href="/admin?s=inbox">Xem tất cả</a></div></div>${sp}`}
 else if(k=='inbox'){const ms=(await env.DB.prepare('SELECT * FROM msg ORDER BY ts DESC LIMIT 200').all()).results;
  body=ms.length?ms.map(m=>`<div class="card msg ${m.seen?'':'new'}"><div class=mh><b>${E(m.name)}</b><span class=mt>${new Date(m.ts).toLocaleString('vi-VN',{timeZone:'Asia/Ho_Chi_Minh'})}</span></div><div class=mt>${[m.phone&&`<a href="tel:${E(m.phone)}">${E(m.phone)}</a>`,m.email&&`<a href="mailto:${E(m.email)}">${E(m.email)}</a>`,E(m.company)].filter(Boolean).join(' · ')}</div><p style="white-space:pre-wrap">${E(m.body)}</p><form method=post action=/admin/msg><input type=hidden name=id value=${m.id}><button class="btn g" name=a value=${m.seen?'unseen':'seen'}>${m.seen?'Đánh dấu chưa đọc':'Đánh dấu đã đọc'}</button> <button class="btn d" name=a value=del onclick="return confirm('Xóa tin nhắn này?')">Xóa</button></form></div>`).join(''):'<div class=card>Chưa có tin nhắn nào.</div>'}
 else if(k=='contact'){const c=CI(await one(env,'set','cinfo')),f=(n,l,v)=>`<div><label>${l}</label><input name=${n} value="${E(v)}"></div>`;
  body=`${okb}<form class=card method=post action=/admin/savec><input type=hidden name=lang value="${lg}"><input type=hidden name=s value=contact><h3>Thông tin hiển thị ở trang Liên hệ và chân trang</h3><div class=fg2>${f('address','Địa chỉ ('+L2+')',c.address[lg])}${f('hours','Giờ làm việc ('+L2+')',c.hours[lg])}${f('phone','Điện thoại',c.phone)}${f('hotline','Hotline',c.hotline)}${f('email','Email',c.email)}${f('website','Website',c.website)}${f('zalo','Zalo (số điện thoại)',c.zalo)}</div><label>Bản đồ Google Maps</label><textarea name=map style="min-height:90px;font-family:inherit">${E(c.map)}</textarea><div class=hint>Trên Google Maps: Chia sẻ, Nhúng bản đồ, Sao chép HTML rồi dán vào đây (hoặc chỉ dán link trong src). Địa chỉ và giờ làm việc được tự dịch sang ngôn ngữ còn lại. Ô nào để trống sẽ không hiển thị.</div><div class=act><button class=btn>Lưu thông tin liên hệ</button></div></form>`}
 else{const rows=(await env.DB.prepare('SELECT slug,vi_t,en_t,vi_b,en_b FROM c WHERE type=?1 ORDER BY ts').bind(ty).all()).results,items=fx?fx.map(x=>rows.find(r=>r.slug==x)||{slug:x}):rows,cur=q.get('e')||(fx?fx[0]:''),v=(cur&&await one(env,ty,cur))||{},one1=k=='slide'||cur=='logo'||cur=='favicon';
  body=`${okb}<div class=two><div class=card><div class=lh><h3>${lb}</h3>${fx?'':`<a class=btn href="${base}">+ Thêm mới</a>`}</div><input class=search placeholder="Tìm kiếm..." oninput="fl(this.value)"><div class=li>${items.map(r=>`<a class="${r.slug==cur?'on':''}" href="${base}&e=${E(r.slug)}"><span>${E(r[lg+'_t']||FL[r.slug]||r.slug)}</span><small>${fx?'':E(r.slug)}${!fx&&stale(r)?' <span style="color:#c2410c">⚠ dịch cũ</span>':''}</small></a>`).join('')||'<p class=mt>Chưa có mục nào.</p>'}</div></div>
<form class=card method=post action=/admin/save><input type=hidden name=type value="${ty}"><input type=hidden name=s value="${k}"><input type=hidden name=lang value="${lg}"><h3>${v.slug?'Chỉnh sửa':'Thêm mới'}${fx?': '+FL[cur]:''}</h3>
${fx?`<label>Mục</label><select name=slug onchange="location='${base}&e='+this.value">${fx.map(x=>`<option value=${x} ${x==cur?'selected':''}>${FL[x]}</option>`).join('')}</select>`:`<label>Đường dẫn (slug, không dấu, ví dụ: phot-co-khi-cm)</label><input name=slug value="${E(v.slug||'')}" ${v.slug?'readonly':''} placeholder="de-trong-se-tu-tao">`}
${ty=='news'?`<label>Ngày đăng (để trống = giữ nguyên)</label><input type=date name=dt value="${v.ts>1e12?new Date(v.ts).toISOString().slice(0,10):''}" style="max-width:220px">`:''}<label>Tiêu đề (${L2})</label><input name=t value="${E(v[lg+'_t']||'')}"><label>Nội dung (${L2})</label>
<div class=tl><button type=button title="In đậm" onclick="wr('**','**')"><b>B</b></button><button type=button title="In nghiêng" onclick="wr('*','*')"><i>I</i></button><button type=button onclick="lk()">Liên kết</button><button type=button onclick="ins('## ')">Tiêu đề</button><button type=button onclick="ins('### ')">Tiêu đề nhỏ</button><button type=button onclick="ins('- ')">Gạch đầu dòng</button><button type=button onclick="ins('> ')">Trích dẫn</button><label class=btn style="margin:0;cursor:pointer;background:#eef2f7;color:#334155">Tải ảnh lên<input type=file accept="image/*" ${one1?'data-one=1':''} onchange="up(this)" style="display:none"></label><button type=button onclick="vid()">Video</button><button type=button onclick="prv()">Xem trước</button></div>
<textarea name=b>${E(v[lg+'_b']||'')}</textarea><div class=imgs id=imgs></div><div id=prv style="display:none"><iframe id=pf style="width:100%;height:520px;border:1px solid var(--bd);border-radius:10px;margin-top:10px;background:#fff"></iframe></div>
<div class=hint>Bạn soạn bằng ${vi?'tiếng Việt':'tiếng Anh'}, hệ thống tự dịch sang ${vi?'tiếng Anh':'tiếng Việt'} khi bấm Lưu (bản dịch cũ sẽ bị thay). Dòng bắt đầu <b>## </b> là tiêu đề nhỏ, dòng bắt đầu <b>- </b> là gạch đầu dòng, dòng <b>/img/...</b> là hình ảnh, nút <b>Video</b> dán link YouTube (hiện thành khung video) (ảnh đầu tiên là ảnh đại diện; chọn kích thước từng ảnh ở các khung ảnh nhỏ bên dưới ô nội dung). Định dạng: <b>**đậm**</b>, <i>*nghiêng*</i>, [chữ](https://liên-kết). Khi dán từ Word, chữ đậm, nghiêng, tiêu đề và danh sách được giữ lại tự động.</div>
<div class=act><button class=btn>Lưu</button>${!fx&&v.slug?`<button class="btn d" formaction=/admin/del onclick="return confirm('Xóa mục này?')">Xóa</button>`:''}${v.slug?`<button type=button class="btn g" onclick="trn('${ty}','${E(v.slug)}','${lg}')">↻ Dịch lại sang ${vi?'English':'Tiếng Việt'}</button>`:''}</div></form></div>${q.get('tr')&&v.slug?`<script>window.addEventListener('load',function(){trn('${ty}','${E(v.slug)}','${lg}')})</script>`:''}`}
 const grp=[['',['dash']],['Nội dung',['product','industry','news']],['Trang & giao diện',['us','contact','slide','brand']],['Khách hàng',['inbox']]],
  nav=grp.map(([h,ks])=>(h?`<h6>${h}</h6>`:'')+ks.map(a=>`<a href="/admin?s=${a}&lang=${lg}" class="${a==k?'on':''}">${IC(ICS[TB[a][1]])}${TB[a][0]}${a=='inbox'&&un?`<span class=badge>${un}</span>`:''}</a>`).join('')).join('');
 return H(`<!doctype html><html lang=vi><head><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>${lb} | SNS-VN Admin</title><style>${ADMCSS}</style></head><body><aside class=sb><div class=br>SNS-VN<small>ADMIN</small></div><nav>${nav}</nav><div class=sbf><a href="/" target=_blank>Xem website</a><a href="/admin/logout">Đăng xuất</a></div></aside><main><header class=tp><h1>${lb}</h1>${['dash','inbox'].includes(k)?'':`<div class=seg><a href="/admin?s=${k}&lang=vi${q.get('e')?'&e='+E(q.get('e')):''}" class="${vi?'on':''}">Tiếng Việt</a><a href="/admin?s=${k}&lang=en${q.get('e')?'&e='+E(q.get('e')):''}" class="${vi?'':'on'}">English</a></div>`}</header><div class=ct>${body}</div></main><script>${ADMJS}</script></body></html>`)}
