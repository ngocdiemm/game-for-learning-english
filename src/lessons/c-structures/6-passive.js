/* C.VI: Câu bị động */
defineChapter('structures', {
  id: 'passive',
  title: 'Câu bị động',
  blurb: 'Khi điều quan trọng là việc gì được làm, không phải ai làm.',
  lessons: [
    {
      id: 'passive-basic',
      title: 'Bị động cơ bản',
      english: 'Passive: present and past simple',
      goal: 'Bạn chuyển được câu chủ động sang bị động ở hiện tại đơn và quá khứ đơn.',
      cards: [
        {
          title: 'Bị động là gì?',
          text: `<b>Câu chủ động</b>: chủ ngữ làm việc. <b>Câu bị động</b>: chủ ngữ nhận tác động, giống “được, bị” trong tiếng Việt.
= S + be + V3
> People speak English here. | Người ta nói tiếng Anh ở đây.
> English is spoken here. | Tiếng Anh được nói ở đây.
- Dùng khi không biết, không cần nói ai làm.
- Tiếng Anh dùng <b>một mẫu</b> cho cả “được” lẫn “bị”.
! English speaks here. | Tiếng Anh không tự nói: English is spoken here.`,
          check: ask(
            'This cake ___ with rice.',
            'is made',
            ['makes', 'is make', 'made by'],
            'Cái bánh không tự làm mà được làm, nên cần be + V3: is made. “Makes” biến cái bánh thành người làm. “Is make” thiếu dạng V3, còn made by không có be để thành động từ của câu.',
          ),
        },
        {
          title: 'Hiện tại đơn: am, is, are + V3',
          text: `Be chia theo <b>chủ ngữ mới</b>, tức là vật nhận tác động. V3 giữ nguyên, không đổi theo chủ ngữ.
= S + am / is / are + V3
> The rooms are cleaned every day. | Các phòng được dọn mỗi ngày.
> Breakfast is served at seven. | Bữa sáng được phục vụ lúc bảy giờ.
- V3 có quy tắc thêm -ed. V3 bất quy tắc phải học: made, sold, written, taken.
! The rooms is cleaned. | Rooms số nhiều: are cleaned.
! It is wrote. | V3 của write là written.`,
          check: ask(
            'Tickets ___ at the gate every evening.',
            'are sold',
            ['is sold', 'are sell', 'sell'],
            'Vé được bán nên cần be + V3, và tickets là số nhiều nên be là are. V3 của sell là sold. “Sell” một mình khiến vé trở thành người bán, còn is không hợp với số nhiều.',
          ),
        },
        {
          title: 'Quá khứ đơn: was, were + V3',
          text: `Muốn đổi thì, chỉ đổi <b>be</b>. V3 vẫn y nguyên.
= S + was / were + V3
> My bike was stolen last night. | Tối qua xe đạp của tôi bị lấy cắp.
> These houses were built in 1990. | Những ngôi nhà này được xây năm 1990.
- <b>Be born</b> (được sinh ra) luôn dùng quá khứ: I was born in Hue.
! My bike stole last night. | Thiếu was: was stolen.
! I am born in 2005. | Việc sinh ra đã qua: I was born in 2005.`,
          check: ask(
            'The windows ___ in the storm yesterday.',
            'were broken',
            ['was broken', 'were broke', 'are broken by'],
            'Yesterday là quá khứ và windows là số nhiều nên dùng were, theo sau là V3 broken. Broke là quá khứ đơn, không phải V3. Was dành cho số ít, còn are thuộc hiện tại.',
          ),
        },
        {
          title: 'Phủ định và câu hỏi',
          text: `Vì đã có <b>be</b>, không cần do, does, did.
= S + be + not + V3
= (Wh) + be + S + V3?
> The letter wasn’t sent. | Lá thư không được gửi đi.
> Is breakfast included? | Có kèm bữa sáng không?
> When was the bridge built? | Cây cầu được xây khi nào?
! Did the bridge built in 1990? | Was the bridge built in 1990?
! It didn’t made here. | It wasn’t made here.`,
          check: ask(
            'Đổi thành câu hỏi: The museum was opened in 2010.',
            'Was the museum opened in 2010?',
            [
              'Did the museum was opened in 2010?',
              'Is the museum was opened in 2010?',
              'Was opened the museum in 2010?',
            ],
            'Câu bị động đã có was, nên chỉ cần đưa was lên trước chủ ngữ. Did không đi cùng was. Opened là V3 và phải đứng sau chủ ngữ the museum, không nhảy lên trước.',
          ),
        },
        {
          title: 'By, with và khi không có bị động',
          text: `Cách chuyển: tân ngữ cũ thành chủ ngữ, động từ thành be + V3, người làm (nếu cần) theo sau <b>by</b>.
= O + be + V3 + by + người làm
> My uncle painted it. It was painted by my uncle. | Nó do chú tôi vẽ.
- Bỏ by people, by someone vì không thêm thông tin.
- <b>With</b> chỉ dụng cụ: cut with a knife.
- Động từ không có tân ngữ thì <b>không có bị động</b>: happen, arrive, die, sleep.
! The accident was happened. | The accident happened.`,
          check: ask(
            'Chọn câu đúng.',
            'The accident happened at noon.',
            [
              'The accident was happened at noon.',
              'The accident is happened at noon.',
              'The accident was happen at noon.',
            ],
            'Happen không có tân ngữ nên không chuyển sang bị động được, dù tiếng Việt nói “tai nạn bị xảy ra”. Vì thế chỉ dùng quá khứ đơn happened, không ghép thêm was hay is.',
          ),
        },
      ],
      story: {
        title: 'Vòng xoay trăm tuổi',
        lines: [
          [
            'The old carousel <b>was built</b> a hundred years ago.',
            'Vòng xoay ngựa gỗ cổ được dựng cách đây một trăm năm.',
          ],
          [
            'The horses <b>were made</b> by a family of carpenters.',
            'Đàn ngựa do một gia đình thợ mộc làm ra.',
          ],
          [
            'One night in a big storm, two horses <b>were broken</b>.',
            'Một đêm bão lớn, hai con ngựa bị gãy.',
          ],
          ['The carousel <b>wasn’t used</b> for ten years.', 'Suốt mười năm, vòng xoay không được dùng.'],
          [
            'Now it <b>is cleaned</b> every morning, and the lights <b>are checked</b> every night.',
            'Giờ nó được lau mỗi sáng, và đèn được kiểm tra mỗi tối.',
          ],
          ['Children love it, and nobody wants to go home.', 'Bọn trẻ rất thích, và chẳng ai muốn về.'],
        ],
        checks: [
          ask(
            'Vì sao câu đầu dùng bị động “was built”?',
            'Vì câu nói về vòng xoay, người dựng không được nêu.',
            [
              'Vì build không có dạng chủ động.',
              'Vì câu có a hundred years ago.',
              'Vì carousel là danh từ số ít.',
            ],
            'Bài đang kể về vòng xoay nên nó làm chủ ngữ, và ai dựng thì không nói tới. Build vẫn có chủ động: They built it. Mốc thời gian chỉ quyết định dùng was, không quyết định dùng bị động.',
          ),
          ask(
            'Đổi câu thứ hai sang chủ động, câu nào đúng?',
            'A family of carpenters made the horses.',
            [
              'The horses made a family of carpenters.',
              'A family of carpenters were made the horses.',
              'A family of carpenters make the horses.',
            ],
            'Người đứng sau by trở thành chủ ngữ, the horses trở về làm tân ngữ, và động từ là quá khứ đơn made. Đảo ngược hai danh từ sẽ thành ngựa làm ra thợ. Make không giữ được thì quá khứ.',
          ),
        ],
      },
      practice: [
        ask(
          'Rice ___ in many countries.',
          'is grown',
          ['grows by', 'is grow', 'are grown'],
          'Lúa được trồng nên dùng be + V3, và rice là danh từ không đếm được nên đi với is. V3 của grow là grown. Are dành cho số nhiều, còn “is grow” thiếu dạng V3.',
        ),
        ask(
          'The letters ___ yesterday morning.',
          'were sent',
          ['was sent', 'were send', 'sent by'],
          'Yesterday morning là quá khứ, letters là số nhiều, vậy be là were, theo sau là V3 sent. Send là nguyên mẫu nên không đứng sau were. Sent by thiếu be và cũng không nêu người gửi.',
        ),
        ask(
          'Chọn câu bị động đúng.',
          'This song was written by my friend.',
          [
            'This song was wrote by my friend.',
            'This song written by my friend.',
            'This song was written from my friend.',
          ],
          'Bị động quá khứ là was + V3, và V3 của write là written, không phải wrote. Thiếu was thì câu không có động từ chia. Người thực hiện đi sau by, không phải from.',
        ),
        ask(
          'Phần nào sai trong câu: “My phone was stole on the bus last week.”',
          'stole',
          ['was', 'on the bus', 'last week'],
          'Sau was phải là V3, mà V3 của steal là stolen, stole chỉ là quá khứ đơn. Was hợp với my phone số ít và với last week. On the bus là cụm chỉ nơi chốn đúng.',
        ),
        ask(
          'Đổi sang bị động: They clean the pool every day.',
          'The pool is cleaned every day.',
          [
            'The pool cleans every day.',
            'The pool was cleaned every day.',
            'The pool is clean by them every day.',
          ],
          'Câu gốc ở hiện tại đơn nên be là is, và clean đổi thành V3 cleaned. Was làm đổi thì. “The pool cleans” khiến hồ bơi tự dọn. They không rõ là ai nên bỏ luôn phần by them.',
        ),
        ask(
          'Đổi sang bị động: Tom painted the doors.',
          'The doors were painted by Tom.',
          ['The doors was painted by Tom.', 'The doors painted by Tom.', 'Tom was painted by the doors.'],
          'Tân ngữ the doors lên làm chủ ngữ, số nhiều và ở quá khứ nên dùng were painted. Tom theo sau by. Nếu giữ Tom làm chủ ngữ, câu sẽ thành những cánh cửa sơn Tom.',
        ),
        ask(
          '___ these shoes made in Viet Nam?',
          'Were',
          ['Did', 'Was', 'Do'],
          'Trong câu có V3 made và đôi giày được làm ra, nên đây là câu hỏi bị động, mở đầu bằng be. Shoes là số nhiều nên dùng were, không dùng was. Did và do không đi với V3.',
        ),
        ask(
          'The meal ___ included in the price. You have to pay extra.',
          'isn’t',
          ['doesn’t', 'didn’t', 'aren’t'],
          'Included là V3 trong câu bị động nên phủ định dùng be + not. The meal là số ít nên chọn isn’t. Doesn’t và didn’t phải đi với nguyên mẫu include, còn aren’t dành cho số nhiều.',
        ),
        ask(
          'Dịch: “Tôi sinh ra ở Đà Nẵng.”',
          'I was born in Da Nang.',
          ['I am born in Da Nang.', 'I born in Da Nang.', 'I was bear in Da Nang.'],
          'Be born nói về một việc đã qua nên dùng was. Tiếng Việt không có dấu hiệu thì nên ta hay viết am born hoặc bỏ hẳn be. V3 trong cụm này là born, không phải bear.',
        ),
        ask(
          'Câu nào không thể chuyển sang bị động?',
          'The train arrived late.',
          ['The boy opened the gate.', 'My mother cooked dinner.', 'Someone took my bag.'],
          'Arrive không có tân ngữ, nên không có gì để đưa lên làm chủ ngữ bị động. Ba câu kia đều có tân ngữ: the gate, dinner, my bag. Late chỉ là trạng từ cho biết tàu đến ra sao.',
        ),
        ask(
          'The bread was cut ___ a small knife.',
          'with',
          ['by', 'from', 'at'],
          'Con dao là dụng cụ, không phải người thực hiện, nên dùng with. By chỉ người hoặc thứ gây ra hành động, như cut by my father. From và at không diễn tả công cụ.',
        ),
        ask(
          'Vì sao câu “My wallet was stolen” không cần by someone?',
          'Vì by someone không cho thêm thông tin gì.',
          [
            'Vì by chỉ dùng ở hiện tại.',
            'Vì wallet là đồ vật nên không có by.',
            'Vì stolen không đi với by.',
          ],
          'Ai cũng hiểu có người lấy, nên thêm by someone là thừa. By vẫn dùng ở mọi thì và với đồ vật khi người làm quan trọng, ví dụ was stolen by a neighbour.',
        ),
        ask(
          'Where ___?',
          'was this photo taken',
          ['did this photo taken', 'this photo was taken', 'was taken this photo'],
          'Câu hỏi bị động có trật tự từ để hỏi + be + chủ ngữ + V3. Did không đi với V3 taken. “This photo was taken” là trật tự câu kể, còn “was taken this photo” đặt V3 trước chủ ngữ.',
        ),
        ask(
          'Câu nào nói rằng chính con chó là bên bị cắn?',
          'The dog was bitten by the cat.',
          ['The dog bit the cat.', 'The cat was bitten by the dog.', 'The dog was biting the cat.'],
          'Was bitten là bị động, chủ ngữ the dog chịu tác động, còn con mèo đứng sau by là bên cắn. Bit và was biting đều là chủ động, trong đó con chó là kẻ cắn.',
        ),
      ],
      tip: 'Bị động = be + V3; thì nằm ở be.',
    },
    {
      id: 'passive-all-tenses',
      title: 'Bị động ở mọi thì',
      english: 'Passive in all tenses',
      goal: 'Bạn lập được câu bị động ở thì tiếp diễn, hoàn thành và tương lai.',
      cards: [
        {
          title: 'Be mang thì, V3 không đổi',
          text: `Đổi sang thì nào cũng làm hai bước: chia <b>be</b> theo thì đó, rồi thêm <b>V3</b> của động từ chính.
= S + be (chia theo thì) + V3
# Thì | Bị động của clean
# hiện tại đơn | is cleaned
# quá khứ đơn | was cleaned
# tương lai | will be cleaned
> The room will be cleaned at noon. | Phòng sẽ được dọn lúc trưa.
- Câu bị động luôn có V3 ở cuối cụm động từ.`,
          check: ask(
            'Your order ___ tomorrow.',
            'will be sent',
            ['will sent', 'will be send', 'will is sent'],
            'Tomorrow cần will, sau will là be nguyên mẫu, rồi V3 sent. Will sent thiếu be. Send chưa phải V3. Is là dạng đã chia nên không đứng ngay sau will.',
          ),
        },
        {
          title: 'Tiếp diễn: being + V3',
          text: `Việc <b>đang được làm</b> tại lúc nói, hoặc lúc nào đó trong quá khứ.
= S + am/is/are + being + V3
= S + was/were + being + V3
> The road is being repaired. | Con đường đang được sửa.
> Dinner was being cooked when we arrived. | Bữa tối đang được nấu khi chúng tôi đến.
- <b>Being</b> cho biết việc còn dở dang.
! The road is repairing. | Con đường không tự sửa: is being repaired.`,
          check: ask(
            'Please wait. Your car ___ now.',
            'is being washed',
            ['is washing', 'is been washed', 'is being wash'],
            'Xe đang được rửa đúng lúc này nên dùng is being + V3 washed. Is washing nghĩa là chiếc xe đang rửa thứ gì đó. Been chỉ đi sau have, còn wash phải ở dạng V3.',
          ),
        },
        {
          title: 'Hoàn thành: been + V3',
          text: `= S + have/has + been + V3
= S + had + been + V3
> The tickets have been sold. | Vé đã được bán hết.
> The gate had been closed before we came. | Cổng đã bị đóng trước khi chúng tôi đến.
- <b>Been</b> đứng sau have, <b>being</b> đứng sau be.
- Just, already, yet đứng như ở câu chủ động: has <b>just</b> been cleaned.
! The tickets have sold already by us. | Thiếu been: have already been sold.`,
          check: ask(
            'The lights ___ yet, so it’s dark.',
            'haven’t been repaired',
            ['haven’t repaired', 'haven’t being repaired', 'hasn’t been repaired'],
            'Yet đi với hiện tại hoàn thành, và đèn được sửa nên cần been + V3. Haven’t repaired biến đèn thành người sửa. Being không đứng sau have. The lights là số nhiều nên không dùng hasn’t.',
          ),
        },
        {
          title: 'Tương lai và be going to',
          text: `= S + will + be + V3
= S + am/is/are + going to + be + V3
= S + will + have been + V3
> A new school will be built here. | Một trường mới sẽ được xây ở đây.
> The show is going to be cancelled. | Buổi diễn sắp bị huỷ.
> The work will have been finished by Friday. | Đến thứ Sáu, việc sẽ được làm xong.
! It is going to cancel. | It is going to be cancelled.`,
          check: ask(
            'Look at those clouds! The picnic is going to ___.',
            'be cancelled',
            ['cancel', 'cancelled', 'being cancelled'],
            'Buổi dã ngoại bị huỷ chứ không tự huỷ, nên sau going to cần be + V3. Cancel ở dạng chủ động. Cancelled thiếu be, còn sau to phải là nguyên mẫu be chứ không phải being.',
          ),
        },
        {
          title: 'Get + V3 và lỗi thường gặp',
          text: `Khi nói thân mật, <b>get</b> có thể thay be, nhất là với việc bất ngờ hoặc không vui.
= S + get / got + V3
> He got hurt in the game. | Anh ấy bị đau trong trận đấu.
> My bag got stolen. | Túi của tôi bị lấy cắp.
- Get là động từ thường: Did you get paid?
- Thì hoàn thành tiếp diễn gần như không dùng bị động. Dùng hoàn thành đơn thay thế.
! It has been being built for a year. | Quá nặng nề, nên tránh.`,
          check: ask(
            'Câu hỏi nào đúng với get: “Bạn có được trả tiền không?”',
            'Did you get paid?',
            ['Got you paid?', 'Were you get paid?', 'Did you get pay?'],
            'Trong mẫu get + V3, get là động từ thường nên câu hỏi quá khứ mượn did: Did you get paid? Were không ghép với get. Sau get phải là V3 paid, không phải nguyên mẫu pay.',
          ),
        },
      ],
      story: {
        title: 'Trước giờ khai mạc',
        lines: [
          [
            'It’s five o’clock, and the funfair <b>is being prepared</b> for tonight.',
            'Năm giờ chiều, hội chợ đang được chuẩn bị cho tối nay.',
          ],
          [
            'The rides <b>have been checked</b>, but the paths <b>haven’t been cleaned</b> yet.',
            'Các trò chơi đã được kiểm tra, nhưng lối đi chưa được quét.',
          ],
          [
            'Last year, a tent <b>was blown</b> down while the music <b>was being tested</b>.',
            'Năm ngoái, một cái lều bị thổi sập trong lúc đang thử nhạc.',
          ],
          [
            'This year, all the tents <b>have been tied</b> to the ground.',
            'Năm nay, mọi cái lều đều đã được buộc xuống đất.',
          ],
          ['The gate <b>will be opened</b> at six.', 'Cổng sẽ được mở lúc sáu giờ.'],
          [
            'By midnight, a thousand hot dogs <b>will have been eaten</b>!',
            'Đến nửa đêm, một nghìn chiếc bánh mì kẹp xúc xích sẽ được ăn hết!',
          ],
        ],
        checks: [
          ask(
            'Đổi “is being prepared” thành “has been prepared” thì nghĩa đổi ra sao?',
            'Từ đang chuẩn bị thành đã chuẩn bị xong.',
            ['Từ chuẩn bị xong thành đang chuẩn bị.', 'Từ bị động thành chủ động.', 'Nghĩa không thay đổi.'],
            'Being sau is cho biết việc còn dang dở. Been sau has cho biết việc đã hoàn tất trước lúc nói. Cả hai cụm đều kết thúc bằng V3 prepared nên đều là bị động.',
          ),
          ask(
            'Vì sao dùng “was being tested” trong câu về năm ngoái?',
            'Vì việc thử nhạc đang dở khi lều đổ.',
            [
              'Vì việc thử nhạc xong trước khi lều đổ.',
              'Vì việc thử nhạc sẽ diễn ra tối nay.',
              'Vì chính âm nhạc đang thử cái lều.',
            ],
            'While và was being + V3 dựng cảnh nền đang kéo dài, còn was blown down là việc ngắn xen vào. Nếu việc thử đã xong trước đó, câu phải dùng had been tested. Nhạc được thử nên cần bị động.',
          ),
        ],
      },
      practice: [
        ask(
          'The new bridge ___ next year.',
          'will be opened',
          ['will opened', 'will be open it', 'was opened'],
          'Next year cần tương lai, và cây cầu được người ta khánh thành nên dùng will be + V3. Will opened thiếu be. Was opened thuộc quá khứ, còn “be open it” thừa tân ngữ it.',
        ),
        ask(
          'Be careful! The floor ___ at the moment.',
          'is being cleaned',
          ['is cleaning', 'has being cleaned', 'is be cleaned'],
          'At the moment báo việc đang diễn ra, và sàn nhà được lau, nên dùng is being cleaned. Is cleaning khiến sàn nhà đi lau. Has đi với been, không đi với being.',
        ),
        ask(
          'My passport ___ already.',
          'has been found',
          ['has found', 'have been found', 'has been find'],
          'Already với kết quả còn đến nay cần hiện tại hoàn thành, và hộ chiếu được tìm thấy: has been + V3 found. Has found thiếu been. Have không hợp với số ít, find chưa phải V3.',
        ),
        ask(
          'Đổi sang bị động: They are building a hotel.',
          'A hotel is being built.',
          ['A hotel is building.', 'A hotel is being build.', 'A hotel has been built.'],
          'Câu gốc ở hiện tại tiếp diễn nên be thành is being, theo sau là V3 built. Is building bỏ mất being, còn build chưa phải V3. Has been built nghĩa là đã xây xong, làm đổi thì của câu gốc.',
        ),
        ask(
          'Đổi sang bị động: Someone has eaten my sandwich.',
          'My sandwich has been eaten.',
          ['My sandwich has eaten.', 'My sandwich has been ate.', 'My sandwich was being eaten.'],
          'Has eaten trở thành has been eaten, giữ nguyên thì và thêm been. Bỏ been thì bánh mì tự ăn. Ate là quá khứ đơn, không phải V3. Was being eaten đổi sang quá khứ tiếp diễn.',
        ),
        ask(
          'Phần nào sai trong câu: “The house has being painted twice since 2015.”',
          'being',
          ['has', 'painted', 'since 2015'],
          'Sau has phải là been, còn being chỉ đứng sau am, is, are, was, were. Câu đúng là The house has been painted twice. Since 2015 rất hợp với hiện tại hoàn thành.',
        ),
        ask(
          'When I got to the station, my train ___.',
          'had been cancelled',
          ['had cancelled', 'has been cancelled', 'had been cancel'],
          'Chuyến tàu bị huỷ trước lúc tôi đến, tức là trước một mốc quá khứ, nên dùng had been + V3. Had cancelled là chủ động. Has thuộc hiện tại, còn cancel chưa ở dạng V3.',
        ),
        ask(
          'Lan couldn’t use her laptop last Monday because it ___ at the shop.',
          'was being repaired',
          ['was repairing', 'is being repaired', 'was been repaired'],
          'Last Monday là quá khứ và lúc đó máy đang được sửa, nên dùng was being repaired. Was repairing khiến máy tính trở thành thợ. Is sai thì, và been không đứng sau was.',
        ),
        ask(
          'The winners ___ going to be invited on stage.',
          'are',
          ['will', 'have', 'do'],
          'Be going to cần be chia theo chủ ngữ: the winners số nhiều nên là are. Phần sau going to be invited đã đủ bị động. Will, have và do không kết hợp với going to.',
        ),
        ask(
          'Chọn câu hỏi đúng.',
          'Has the room been cleaned yet?',
          ['Has been the room cleaned yet?', 'Has the room cleaned yet?', 'Did the room been cleaned yet?'],
          'Chỉ has được đưa lên trước chủ ngữ, been và V3 ở lại phía sau. “Has been the room” đảo quá nhiều. Bỏ been thì thành chủ động, và did không đi với been.',
        ),
        ask(
          'Dịch: “Xe của tôi đang được sửa.”',
          'My car is being repaired.',
          ['My car is repairing.', 'My car has been repaired.', 'My car is been repaired.'],
          '“Đang được” ghép hai ý: đang là tiếp diễn, được là bị động, nên có is being + V3. Is repairing chỉ có ý “đang”. Has been repaired là đã sửa xong, “is been” không tồn tại.',
        ),
        ask(
          'He ___ hurt when he fell off his bike yesterday.',
          'got',
          ['gets', 'did', 'has'],
          'Yesterday và fell cho thấy quá khứ, và got + V3 là cách nói thân mật của bị động: got hurt. Gets ở hiện tại. Did hurt và has hurt không diễn tả “bị đau” trong câu này.',
        ),
        ask(
          'By next June, the work ___.',
          'will have been finished',
          ['will has been finished', 'will have finished by us', 'has been finished'],
          'By next June nói việc xong trước một mốc tương lai, nên dùng will have been + V3. Sau will là nguyên mẫu have, không phải has. Has been finished chỉ tính đến hiện tại.',
        ),
        ask(
          'Cổng hội chợ: “This ride has been closed.” Câu này cho biết điều gì?',
          'Trò chơi đã bị đóng và giờ vẫn không chơi được.',
          [
            'Trò chơi đang được đóng dần.',
            'Trò chơi sẽ bị đóng vào ngày mai.',
            'Trò chơi tự đóng một thứ khác.',
          ],
          'Has been + V3 là hiện tại hoàn thành bị động: việc đã xong, kết quả còn thấy lúc này. Đang đóng dần phải là is being closed, còn ngày mai là will be closed.',
        ),
      ],
      tip: 'Being đi sau be, been đi sau have, và luôn kết thúc bằng V3.',
    },
    {
      id: 'passive-modals',
      title: 'Bị động với modal, to V, V-ing',
      english: 'Passive with modals, infinitives, gerunds',
      goal: 'Bạn dùng được bị động sau can, must, should và ở dạng to be V3, being V3.',
      cards: [
        {
          title: 'Modal + be + V3',
          text: `Sau động từ khuyết thiếu là nguyên mẫu, nên be giữ nguyên là <b>be</b>.
= S + can / must / should / may + be + V3
> This door can be opened from inside. | Cửa này mở được từ bên trong.
> Helmets must be worn. | Phải đội mũ bảo hiểm.
> The work should be finished today. | Việc này nên được làm xong hôm nay.
! It can opened. | Thiếu be: It can be opened.
! It must is paid. | Sau must là be, không phải is.`,
          check: ask(
            'These tickets can ___ online.',
            'be bought',
            ['bought', 'are bought', 'be buy'],
            'Vé được mua nên cần bị động, mà sau can phải là nguyên mẫu be, rồi V3 bought. Thiếu be thì sai cấu trúc. Are là dạng đã chia nên không theo sau can, buy chưa phải V3.',
          ),
        },
        {
          title: 'Phủ định và câu hỏi',
          text: `Not gắn vào modal, và modal đảo lên trước chủ ngữ. Be + V3 ở yên phía sau.
= S + modal + not + be + V3
= Modal + S + be + V3?
> Animals mustn’t be fed. | Không được cho thú ăn.
> Can this shirt be washed? | Áo này giặt được không?
> When should the bill be paid? | Khi nào nên trả hoá đơn?
! Can be this shirt washed? | Chủ ngữ đứng ngay sau can: Can this shirt be washed?`,
          check: ask(
            'Chọn câu hỏi đúng.',
            'Must the form be signed?',
            ['Must be the form signed?', 'Does the form must be signed?', 'Must the form signed?'],
            'Must lên trước chủ ngữ, còn be signed ở lại sau the form. “Must be the form” kéo theo cả be là sai. Must không cần does, và thiếu be thì cụm bị động không còn đủ.',
          ),
        },
        {
          title: 'Have to, need to, ought to',
          text: `Các cụm có <b>to</b> cũng theo cùng cách: sau to là <b>be + V3</b>.
= S + have to / need to / ought to + be + V3
> The room has to be booked early. | Phòng phải được đặt sớm.
> The dog needs to be washed. | Con chó cần được tắm.
> It doesn’t have to be done today. | Không cần làm việc đó hôm nay.
- Need + V-ing cũng có nghĩa bị động: The dog needs washing.
! The room has to book. | Phòng không tự đặt: has to be booked.`,
          check: ask(
            'The bread has to ___ at 200 degrees.',
            'be baked',
            ['bake it', 'baked', 'is baked'],
            'Bánh mì được nướng nên cần bị động. Sau has to là nguyên mẫu be, rồi V3 baked. Baked một mình thiếu be, còn is baked đã chia nên không theo sau to được.',
          ),
        },
        {
          title: 'To be V3 và being V3',
          text: `Động từ đòi <b>to V</b> thì dùng <b>to be + V3</b>. Động từ hay giới từ đòi <b>V-ing</b> thì dùng <b>being + V3</b>.
= want / hope / expect + to be + V3
= enjoy / hate / giới từ + being + V3
> I want to be invited. | Tôi muốn được mời.
> She hates being photographed. | Cô ấy ghét bị chụp ảnh.
> He is afraid of being laughed at. | Anh ấy sợ bị cười chê.
! I want to invite too. | Nghĩa là tôi muốn mời. Muốn được mời: to be invited.`,
          check: ask(
            'Nobody likes being ___.',
            'shouted at',
            ['shout at', 'shouting at', 'to shout at'],
            'Being + V3 nghĩa là bị làm gì, nên cần V3 shouted. Giới từ at đi theo động từ phải được giữ lại ở cuối. Shout và shouting không phải V3, còn to shout không đứng sau being.',
          ),
        },
        {
          title: 'Bị động của make, see, let',
          text: `Ở chủ động, make và see đi với nguyên mẫu không to. Sang bị động, <b>to xuất hiện</b>.
= S + be made / be seen / be heard + to V
> They made him wait. He was made to wait. | Anh ấy bị bắt phải đợi.
> She was seen to leave at ten. | Người ta thấy cô ấy rời đi lúc mười giờ.
- V-ing thì giữ nguyên: He was seen <b>running</b> away.
- Let không dùng như vậy, đổi sang <b>be allowed to</b>.
! I was let go out. | I was allowed to go out.`,
          check: ask(
            'We were made ___ for two hours.',
            'to wait',
            ['wait', 'waited', 'waiting'],
            'Chủ động là made us wait, không có to, nhưng bị động be made lại cần to: were made to wait. Giữ nguyên wait là lỗi hay gặp nhất. Waited và waiting không theo sau be made.',
          ),
        },
      ],
      story: {
        title: 'Biển báo ở nhà gương',
        lines: [
          ['There is a long sign outside the mirror house.', 'Ngoài nhà gương có một tấm biển dài.'],
          ['“Tickets <b>must be shown</b> at the door.', '“Phải xuất trình vé ở cửa.'],
          ['Bags <b>should be left</b> with the staff.', 'Túi nên được gửi lại cho nhân viên.'],
          ['The mirrors <b>mustn’t be touched</b>.', 'Không được chạm vào gương.'],
          [
            'Small children <b>have to be watched</b> at all times.”',
            'Trẻ nhỏ phải được trông chừng mọi lúc.”',
          ],
          [
            'Nam reads it and laughs: “I don’t want <b>to be lost</b> in there, and I’m afraid of <b>being followed</b> by myself!”',
            'Nam đọc rồi cười: “Mình không muốn bị lạc trong đó, và sợ bị chính mình đi theo!”',
          ],
        ],
        checks: [
          ask(
            'Vì sao biển báo dùng bị động: “Tickets must be shown”?',
            'Vì quy định dành cho tất cả, không cần nêu ai.',
            [
              'Vì must không có câu chủ động.',
              'Vì việc xuất trình đã xảy ra rồi.',
              'Vì tickets là chủ ngữ tự hành động.',
            ],
            'Biển báo quan tâm đến vé, ai cầm vé cũng phải làm theo, nên bị động rất gọn. Must vẫn có chủ động: You must show your ticket. Vé là thứ được đưa ra, không tự làm gì.',
          ),
          ask(
            'Vì sao sau afraid of là being followed, không phải to be followed?',
            'Vì of là giới từ, cần V-ing.',
            ['Vì câu ở thì hiện tại tiếp diễn.', 'Vì followed không phải V3.', 'Vì want đứng trước đó.'],
            'Sau giới từ, động từ có dạng V-ing, và bị động của V-ing là being + V3. Want thì đòi to V nên phần trước là to be lost. Đây không phải thì tiếp diễn vì being là danh động từ.',
          ),
        ],
      },
      practice: [
        ask(
          'This medicine should ___ after meals.',
          'be taken',
          ['take', 'be took', 'is taken'],
          'Thuốc được uống nên cần bị động. Sau should là nguyên mẫu be, rồi V3 của take là taken. Took là quá khứ đơn. Is đã chia nên không đứng sau should được.',
        ),
        ask(
          'Chọn câu đúng.',
          'The stars can be seen tonight.',
          ['The stars can seen tonight.', 'The stars can be saw tonight.', 'The stars can are seen tonight.'],
          'Can + be + V3 là mẫu bị động với động từ khuyết thiếu. V3 của see là seen, còn saw là quá khứ đơn. Thiếu be hoặc thay be bằng are đều sai vì sau can cần nguyên mẫu.',
        ),
        ask(
          'Phần nào sai trong câu: “The report must be finish before Friday.”',
          'finish',
          ['must', 'be', 'before Friday'],
          'Bản báo cáo được làm xong nên sau must be phải là V3 finished. Must và be đã đúng mẫu modal + be + V3. Before Friday chỉ hạn chót, dùng đúng giới từ.',
        ),
        ask(
          'Đổi sang bị động: You mustn’t open this box.',
          'This box mustn’t be opened.',
          ['This box mustn’t opened.', 'This box isn’t must be opened.', 'This box mustn’t be opening.'],
          'Tân ngữ this box lên làm chủ ngữ, mustn’t giữ nguyên, open thành be opened. Thiếu be thì không thành bị động. Must tự nhận not nên không cần isn’t, và opening là chủ động.',
        ),
        ask(
          'Đổi sang bị động: We have to clean the kitchen.',
          'The kitchen has to be cleaned.',
          [
            'The kitchen have to be cleaned.',
            'The kitchen has to clean.',
            'The kitchen has to been cleaned.',
          ],
          'Chủ ngữ mới the kitchen là số ít nên have to thành has to, sau đó là be cleaned. Has to clean khiến nhà bếp tự dọn. Sau to phải là nguyên mẫu be, không phải been.',
        ),
        ask(
          '___ this jacket be washed by hand?',
          'Should',
          ['Does', 'Is', 'Has'],
          'Phía sau có be nguyên mẫu + V3, nên đầu câu phải là động từ khuyết thiếu: should. Is và has không đi với be nguyên mẫu. Does đòi động từ thường, không ghép với be ở mẫu này.',
        ),
        ask(
          'Mai wants ___ to the party.',
          'to be invited',
          ['be invited', 'being invited', 'to invited'],
          'Want đi với to V, mà Mai muốn được mời nên dùng dạng bị động to be + V3. Be invited thiếu to. Being invited hợp với enjoy hoặc giới từ, còn “to invited” thiếu be.',
        ),
        ask(
          'My little brother is afraid of ___ alone at home.',
          'being left',
          ['to be left', 'be left', 'been left'],
          'Of là giới từ nên theo sau là V-ing, và em trai bị để lại nên cần bị động: being left. To be left không đứng sau of. Been chỉ đi sau have, và be nguyên mẫu cũng không hợp.',
        ),
        ask(
          'The students were made ___ the exercise again.',
          'to do',
          ['do', 'doing', 'did'],
          'Khi make chuyển sang bị động, động từ sau phải có to: were made to do. Ở câu chủ động mới là made them do, không có to. Doing và did không theo sau be made.',
        ),
        ask(
          '“They let us leave early.” Câu bị động tương ứng là câu nào?',
          'We were allowed to leave early.',
          ['We were let to leave early.', 'We allowed to leave early.', 'We were allowed leave early.'],
          'Let hầu như không dùng ở bị động với nghĩa cho phép, nên thay bằng be allowed to. “We allowed” thiếu were và thành người cho phép. Bỏ to trước leave cũng sai mẫu của allow.',
        ),
        ask(
          'Dịch: “Việc này có thể được làm ngày mai.”',
          'This can be done tomorrow.',
          ['This can done tomorrow.', 'This can be did tomorrow.', 'This can do tomorrow.'],
          '“Có thể được làm” là can + be + V3, và V3 của do là done. Did là quá khứ đơn. Can do biến this thành người làm, còn “can done” thiếu be ở giữa.',
        ),
        ask(
          'Câu nào cùng nghĩa với “The car needs washing”?',
          'The car needs to be washed.',
          ['The car needs to wash.', 'The car needs be washed.', 'The car needs to washing.'],
          'Need + V-ing với vật mang nghĩa bị động, tương đương need to be + V3. Needs to wash nghĩa là xe phải đi rửa cái gì đó. Hai cụm còn lại thiếu to hoặc trộn lẫn to với V-ing.',
        ),
        ask(
          '“I want to pay” và “I want to be paid” khác nhau thế nào?',
          'Câu đầu tôi trả tiền, câu sau tôi được trả tiền.',
          [
            'Câu đầu tôi được trả tiền, câu sau tôi trả tiền.',
            'Hai câu cùng nghĩa.',
            'Câu sau nói về quá khứ.',
          ],
          'To pay là chủ động nên tôi là người đưa tiền. To be paid là bị động nên tôi nhận tiền. Paid ở đây là V3 trong cụm bị động, không phải quá khứ đơn.',
        ),
        ask(
          'He was seen ___ the building at midnight.',
          'to enter',
          ['enter', 'entered', 'to entering'],
          'Chủ động là saw him enter không có to, nhưng khi chuyển sang bị động phải thêm to: was seen to enter. Entered đã chia thì. Sau to này là nguyên mẫu, không phải entering.',
        ),
      ],
      tip: 'Can be done, to be done, being done: chỉ be đổi dạng, V3 đứng yên.',
    },
    {
      id: 'passive-reporting',
      title: 'Được cho, người ta nói rằng',
      english: 'Two objects; It is said that',
      goal: 'Bạn chuyển được câu có hai tân ngữ và dùng mẫu It is said that, is said to.',
      cards: [
        {
          title: 'Hai tân ngữ, hai câu bị động',
          text: `Động từ như <b>give, send, show, offer, tell, teach, pay</b> có hai tân ngữ: người và vật. Tiếng Anh thích đưa <b>người</b> lên làm chủ ngữ.
= người + be + V3 + vật
> They gave Lan a prize. | Họ trao cho Lan một giải thưởng.
> Lan was given a prize. | Lan được trao một giải thưởng.
> I was told the news. | Tôi được báo tin.
! Lan was given to a prize. | Sau V3 là vật luôn, không có to.`,
          check: ask(
            'I ___ a new job last week.',
            'was offered',
            ['offered to', 'was offer', 'am offered by'],
            'Tôi là người nhận lời mời làm việc, nên dùng was + V3 offered, rồi đến vật a new job. Offer chưa phải V3. Last week cần was chứ không phải am, và a new job không phải bên thực hiện để dùng by.',
          ),
        },
        {
          title: 'Khi vật làm chủ ngữ',
          text: `Đưa <b>vật</b> lên đầu thì người nhận cần <b>to</b> hoặc <b>for</b>.
= vật + be + V3 + to + người
= vật + be + V3 + for + người
> The prize was given to Lan. | Giải được trao cho Lan.
> This cake was made for you. | Bánh này được làm cho bạn.
- to: give, send, show, offer, teach, pay
- for: make, buy, cook, find, get
! The letter was sent me. | The letter was sent to me.`,
          check: ask(
            'The first prize was given ___ the youngest player.',
            'to',
            ['for', 'of', 'at'],
            'Vật the first prize làm chủ ngữ, nên người nhận đứng sau to theo mẫu give something to someone. Of và at không chỉ người nhận. For đi với make, buy, cook, không đi với give.',
          ),
        },
        {
          title: 'It is said that',
          text: `Muốn nói “người ta nói rằng, nghe nói” mà không nêu ai nói:
= It + is + said / believed / thought / known + that + S + V
> People say that he is rich. It is said that he is rich. | Người ta nói rằng ông ấy giàu.
> It is believed that the house is very old. | Người ta tin rằng ngôi nhà rất cổ.
- It chỉ giữ chỗ chủ ngữ. Hay gặp trong tin tức, bài viết.
! Is said that he is rich. | Thiếu it.
! It says that ... | It says dùng cho sách, biển báo.`,
          check: ask(
            'Điền để có nghĩa “Người ta nói rằng hồ này rất sâu”: ___ that this lake is very deep.',
            'It is said',
            ['It said', 'Is said', 'People is said'],
            'Mẫu trang trọng cho “người ta nói rằng” là It is said that. Is said thiếu chủ ngữ giả it. It said nghĩa là nó đã nói. People đi với say ở chủ động: People say that.',
          ),
        },
        {
          title: 'He is said to be rich',
          text: `Cách thứ hai: đưa chủ ngữ của mệnh đề that lên đầu, rồi dùng <b>to V</b>.
= S + be + said / believed / thought + to V
> It is said that he is rich. He is said to be rich. | Nghe nói ông ấy giàu.
> The ghost is believed to live here. | Người ta tin con ma sống ở đây.
- Việc đang diễn ra: to be + V-ing.
> She is thought to be hiding. | Người ta nghĩ cô ấy đang trốn.
! He is said that he is rich. | Trộn hai mẫu. Chọn một trong hai.`,
          check: ask(
            'The old man ___ very kind.',
            'is said to be',
            ['is said that he is', 'says to be', 'is said be'],
            'Khi người được nói đến làm chủ ngữ, mẫu câu là be said + to V: is said to be. Mệnh đề that chỉ đi sau It is said. Says là chủ động, còn “is said be” thiếu to.',
          ),
        },
        {
          title: 'Việc quá khứ; lỗi hay gặp',
          text: `Điều được nói đến đã xảy ra <b>trước đó</b>: dùng to have + V3.
= S + be + said + to have + V3
> People say he lived in Paris. He is said to have lived in Paris. | Nghe nói ông ấy từng sống ở Paris.
<b>Be supposed to</b>: được cho là, hoặc đáng lẽ phải.
> We are supposed to be there at six. | Chúng ta phải có mặt lúc sáu giờ.
- Explain, say, suggest không nhận người làm chủ ngữ bị động.
! I was explained the rules. | The rules were explained to me.`,
          check: ask(
            'Chọn câu đúng.',
            'The rules were explained to us.',
            [
              'We were explained the rules.',
              'We were explained to the rules.',
              'The rules were explained us.',
            ],
            'Explain chỉ có một tân ngữ là vật, người nghe luôn đi sau to. Vì vậy chỉ the rules lên làm chủ ngữ được. Give thì khác, cho phép nói We were given the rules.',
          ),
        },
      ],
      story: {
        title: 'Con ma ở lâu đài',
        lines: [
          [
            'Visitors <b>are given</b> a small lamp at the door of the old castle.',
            'Ở cửa lâu đài cổ, khách được phát một chiếc đèn nhỏ.',
          ],
          [
            '<b>It is said that</b> a ghost lives in the tower.',
            'Người ta nói rằng có con ma sống trong tháp.',
          ],
          ['She <b>is believed to be</b> a princess.', 'Người ta tin cô ấy là một nàng công chúa.'],
          [
            'She <b>is said to have lost</b> her ring there two hundred years ago.',
            'Nghe nói cô đánh mất chiếc nhẫn ở đó hai trăm năm trước.',
          ],
          [
            'Last night Tom <b>was shown</b> a gold ring by the guide.',
            'Tối qua Tom được người hướng dẫn cho xem một chiếc nhẫn vàng.',
          ],
          [
            '“This <b>was given to</b> me by a lady in white,” the guide said quietly.',
            '“Một quý cô áo trắng đã đưa nó cho tôi,” người hướng dẫn khẽ nói.',
          ],
        ],
        checks: [
          ask(
            'Vì sao dùng “to have lost” chứ không phải “to lose”?',
            'Vì việc mất nhẫn xảy ra trước lúc người ta kể.',
            ['Vì cô ấy sắp mất nhẫn.', 'Vì sau said luôn là to have.', 'Vì lose không có dạng nguyên mẫu.'],
            'Người ta đang kể ở hiện tại (is said), còn việc mất nhẫn ở hai trăm năm trước, nên cần to have + V3. Với việc hiện tại chỉ cần to V, như is believed to be a princess ngay câu trước.',
          ),
          ask(
            'Đổi “Tom was shown a gold ring” để a gold ring làm chủ ngữ, câu nào đúng?',
            'A gold ring was shown to Tom.',
            ['A gold ring was shown Tom.', 'A gold ring showed to Tom.', 'A gold ring was shown by Tom.'],
            'Vật đứng đầu thì người nhận cần to: was shown to Tom. By Tom nghĩa là Tom cho người khác xem, ngược với truyện. Showed là chủ động, chiếc nhẫn không tự cho ai xem được.',
          ),
        ],
      },
      practice: [
        ask(
          'We ___ free drinks at the party last night.',
          'were given',
          ['gave to', 'was given', 'were gave'],
          'Chúng tôi là người nhận đồ uống nên dùng bị động, chủ ngữ we ở quá khứ đi với were. V3 của give là given, không phải gave. Was không hợp với we.',
        ),
        ask(
          'Đổi sang bị động: They sent me a letter.',
          'I was sent a letter.',
          ['I was sent to a letter.', 'I sent a letter.', 'Me was sent a letter.'],
          'Người nhận lên làm chủ ngữ nên me thành I, rồi was sent và đến vật a letter. To chỉ cần khi vật làm chủ ngữ: A letter was sent to me. I sent thì tôi thành người gửi.',
        ),
        ask(
          'The flowers were sent ___ my mother on her birthday, and she loved them.',
          'to',
          ['at', 'with', 'of'],
          'Vật the flowers làm chủ ngữ và mẹ tôi là người nhận, nên theo mẫu send something to someone ta dùng to. At, with và of không chỉ người nhận sau động từ send.',
        ),
        ask(
          'Chọn câu đúng.',
          'Mai was told the truth.',
          ['Mai was told to the truth.', 'Mai was said the truth.', 'Mai told the truth by them.'],
          'Tell có hai tân ngữ nên người nghe lên làm chủ ngữ được, và vật theo ngay sau told. Say không nhận người làm chủ ngữ theo mẫu này. Mai told là chủ động, không đi với by them.',
        ),
        ask(
          'Phần nào sai trong câu: “I was explained the problem by the teacher.”',
          'I was explained',
          ['the problem', 'by', 'the teacher'],
          'Explain không đi với người làm tân ngữ trực tiếp, nên I không thể làm chủ ngữ bị động. Phải viết The problem was explained to me by the teacher. By the teacher nêu người giải thích là đúng.',
        ),
        ask(
          'Đổi câu: People believe that the painting is very old.',
          'It is believed that the painting is very old.',
          [
            'It believes that the painting is very old.',
            'It is believed the painting to be very old.',
            'Is believed that the painting is very old.',
          ],
          'People believe that chuyển thành It is believed that, phần mệnh đề giữ nguyên. “It believes” biến it thành người tin. Thiếu it thì câu không có chủ ngữ, còn to be chỉ dùng khi the painting đứng đầu.',
        ),
        ask(
          'This beach ___ the best in the country.',
          'is said to be',
          ['is said that is', 'said to be', 'is saying to be'],
          'Chủ ngữ là điều được nhắc tới nên dùng is said + to be. That chỉ đi sau It is said. Said to be thiếu is, còn is saying là chủ động, bãi biển không nói được.',
        ),
        ask(
          'Câu nào cùng nghĩa với “It is thought that she is in Hue”?',
          'She is thought to be in Hue.',
          [
            'She thinks to be in Hue.',
            'She is thought that she is in Hue.',
            'She is thought to have been in Hue.',
          ],
          'She lên làm chủ ngữ, theo sau là is thought to be vì việc ở Huế là hiện tại. To have been chuyển sang quá khứ. Mẫu có that không đi với chủ ngữ she.',
        ),
        ask(
          'Nghe nói ông ấy từng làm đầu bếp hồi trẻ. Câu nào đúng?',
          'He is said to have worked as a cook.',
          [
            'He is said to work as a cook.',
            'He is said to has worked as a cook.',
            'He is said have worked as a cook.',
          ],
          'Việc làm đầu bếp thuộc về thời trẻ, xảy ra trước lúc người ta nói, nên dùng to have + V3. To work nghĩa là hiện vẫn làm. Sau to là nguyên mẫu have, không phải has, và không được bỏ to.',
        ),
        ask(
          'The meeting ___ to start at nine, but nobody is here.',
          'was supposed',
          ['supposed', 'was suppose', 'is supposing'],
          'Be supposed to nghĩa là đáng lẽ, theo kế hoạch. Cụm này luôn có be và V3 supposed. Bỏ was hoặc bỏ đuôi -d đều là lỗi viết hay gặp. Dạng -ing không dùng theo nghĩa này.',
        ),
        ask(
          'This toy was made ___ my son by his grandfather.',
          'for',
          ['to', 'at', 'from'],
          'Make đi với for khi nêu người được hưởng: made for my son. By đã được dùng cho người làm ra là ông nội. To đi với give, send, show, còn from chỉ chất liệu hoặc nơi xuất phát.',
        ),
        ask(
          'Dịch: “Người ta nói rằng ngôi nhà này có ma.”',
          'It is said that there is a ghost in this house.',
          [
            'It said that there is a ghost in this house.',
            'Is said that there is a ghost in this house.',
            'People are said that there is a ghost in this house.',
          ],
          '“Người ta nói rằng” là It is said that, sau đó là một mệnh đề đầy đủ với there is. Bỏ it thì thiếu chủ ngữ. It said nghĩa là “nó đã nói”, còn people phải đi với say ở chủ động.',
        ),
        ask(
          'Vì sao câu “He is said that he is a doctor” sai?',
          'Vì sau he is said phải là to V.',
          [
            'Vì said phải đổi thành told.',
            'Vì he không làm chủ ngữ bị động được.',
            'Vì doctor không cần mạo từ a.',
          ],
          'Câu trộn hai mẫu. Có thể nói It is said that he is a doctor, hoặc He is said to be a doctor. He hoàn toàn làm chủ ngữ được ở mẫu thứ hai, và nghề nghiệp luôn cần a.',
        ),
        ask(
          'Câu nào nói rằng Nam là người nhận tiền?',
          'Nam was paid fifty dollars.',
          ['Nam paid fifty dollars.', 'Fifty dollars was paid by Nam.', 'Nam has paid fifty dollars.'],
          'Was paid là bị động với người nhận làm chủ ngữ, nên Nam được trả tiền. Paid và has paid là chủ động, Nam đưa tiền. By Nam cũng cho biết chính Nam là người trả.',
        ),
      ],
      tip: 'It is said that + mệnh đề, còn He is said + to V.',
    },
    {
      id: 'causative',
      title: 'Nhờ người làm: have, get',
      english: 'Causative: have/get something done',
      goal: 'Bạn nói được việc mình thuê, nhờ người khác làm, và phân biệt với việc tự làm.',
      cards: [
        {
          title: 'Tự làm hay nhờ làm?',
          text: `Tiếng Việt nói “tôi đi cắt tóc” dù thợ mới là người cắt. Tiếng Anh phân biệt rõ.
= S + have + vật + V3
> I cut my hair. | Tôi tự cắt tóc.
> I had my hair cut. | Tôi đi cắt tóc (thợ cắt).
> She has her car washed. | Cô ấy mang xe đi rửa.
- Vật đứng <b>giữa</b> have và V3. V3 mang nghĩa bị động: tóc được cắt.
! I had cut my hair at the salon. | Sai trật tự: I had my hair cut.`,
          check: ask(
            'Mai không biết sửa máy tính nên mang ra tiệm. Câu nào đúng?',
            'She had her computer repaired.',
            ['She had repaired her computer.', 'She repaired her computer.', 'She had her computer repair.'],
            'Thợ sửa giúp nên dùng have + vật + V3: had her computer repaired. Had repaired her computer là quá khứ hoàn thành, nghĩa là Mai tự sửa. Câu cuối để repair ở nguyên mẫu, thiếu -ed.',
          ),
        },
        {
          title: 'Chỉ have được chia',
          text: `Đổi thì ở <b>have</b>, còn vật + V3 giữ nguyên.
# Thì | Ví dụ
# hiện tại đơn | I have it cleaned.
# tiếp diễn | I’m having it cleaned.
# quá khứ | I had it cleaned.
# hoàn thành | I’ve had it cleaned.
# tương lai | I’ll have it cleaned.
= have (chia theo thì) + O + V3
> We’re having the roof repaired this week. | Tuần này chúng tôi đang thuê sửa mái nhà.`,
          check: ask(
            'Tomorrow I ___ my eyes tested.',
            'will have',
            ['will be', 'had', 'will'],
            'Tomorrow đặt việc vào tương lai, và người khác đo mắt cho tôi: will have + vật + V3. Will một mình thiếu động từ have. Will be không đi với tân ngữ my eyes, còn had là quá khứ.',
          ),
        },
        {
          title: 'Phủ định và câu hỏi',
          text: `Have ở mẫu này là <b>động từ thường</b>, vì thế cần do, does, did.
= S + don’t/didn’t + have + O + V3
= Do/Did + S + have + O + V3?
> We didn’t have the house painted. | Chúng tôi không thuê sơn nhà.
> Where do you have your hair cut? | Bạn hay cắt tóc ở đâu?
> How often does he have it checked? | Anh ấy đem kiểm tra bao lâu một lần?
! Had you your hair cut? | Did you have your hair cut?`,
          check: ask(
            'Where ___ your photos printed?',
            'did you have',
            ['had you', 'did you had', 'were you have'],
            'Trong mẫu nhờ người làm, have là động từ thường nên câu hỏi quá khứ mượn did, và have trở về nguyên mẫu. “Did you had” chia quá khứ hai lần. Were không đi với have.',
          ),
        },
        {
          title: 'Get something done; nhờ ai',
          text: `<b>Get</b> thay cho have được, thân mật hơn, hay ngụ ý phải lo liệu mới xong.
= get + vật + V3
> I need to get my bike fixed. | Tôi cần đem sửa xe đạp.
Khi nêu <b>người</b> được nhờ, hai động từ khác mẫu:
= have + người + V
= get + người + to V
> I had Tom fix it. | Tôi nhờ Tom sửa.
> I got Tom to fix it. | Tôi nhờ được Tom sửa.
! I got Tom fix it. | Get + người cần to.`,
          check: ask(
            'I got my brother ___ me with the boxes.',
            'to help',
            ['help', 'helped', 'helping'],
            'Sau get là người my brother, nên động từ cần to: got my brother to help. Để help không to là mẫu của have hoặc make. Helped là V3, chỉ dùng khi sau get là vật được tác động.',
          ),
        },
        {
          title: 'Chuyện không may',
          text: `Have + vật + V3 còn kể <b>việc xấu xảy ra với mình</b>, không ai nhờ cả.
> He had his phone stolen. | Anh ấy bị lấy cắp điện thoại.
> We had our flight cancelled. | Chúng tôi bị huỷ chuyến bay.
Chọn dạng động từ theo <b>từ đứng giữa</b>:
= have / get + vật + V3 (vật được làm)
= have + người + V, get + người + to V
! I had my wallet stole. | V3 của steal là stolen.
! He had stolen his phone. | Thành ra anh ấy đi lấy cắp.`,
          check: ask(
            '“Lan had her bag stolen on the bus.” Chuyện gì đã xảy ra?',
            'Lan bị lấy cắp túi.',
            ['Lan lấy cắp một cái túi.', 'Lan nhờ người lấy túi.', 'Lan tìm lại được túi.'],
            'Had + vật + V3 với một việc xấu nghĩa là chủ ngữ gặp phải việc đó. Không ai nhờ kẻ trộm lấy túi mình. Nếu Lan là kẻ trộm, câu phải là Lan stole a bag.',
          ),
        },
      ],
      story: {
        title: 'Đêm trước ngày hội',
        lines: [
          ['Mr Hai owns a small ghost train at the funfair.', 'Chú Hải có một đoàn tàu ma nhỏ ở hội chợ.'],
          [
            'Every spring he <b>has the engine checked</b> by an expert.',
            'Mùa xuân nào chú cũng nhờ chuyên gia kiểm tra động cơ.',
          ],
          [
            'This year he <b>is having the walls painted</b>, too.',
            'Năm nay chú còn đang thuê sơn lại tường.',
          ],
          [
            'He couldn’t draw, so he <b>got Lan to design</b> a new sign.',
            'Chú không biết vẽ nên nhờ Lan thiết kế biển mới.',
          ],
          ['Last week he <b>had two lamps stolen</b>.', 'Tuần trước chú bị lấy mất hai cái đèn.'],
          [
            'So now he wants to <b>get a new lock put</b> on the door.',
            'Vì vậy giờ chú muốn cho lắp ổ khoá mới ở cửa.',
          ],
        ],
        checks: [
          ask(
            '“Had two lamps stolen” khác “has the engine checked” ở điểm nào?',
            'Một bên là việc không may, một bên là việc nhờ người làm.',
            [
              'Cả hai đều là việc chú Hải tự làm.',
              'Một bên chủ động, một bên bị động do chú làm.',
              'Cả hai đều là việc chú nhờ người khác.',
            ],
            'Hai cụm cùng mẫu have + vật + V3, nhưng ngữ cảnh cho nghĩa khác nhau. Kiểm tra động cơ là việc chú thuê chuyên gia. Mất đèn là điều chú gánh chịu, không ai nhờ trộm cả.',
          ),
          ask(
            'Vì sao viết “got Lan to design” mà không phải “got Lan designed”?',
            'Vì Lan là người làm việc thiết kế.',
            [
              'Vì Lan là thứ được thiết kế.',
              'Vì design không có V3.',
              'Vì got chỉ đi với to V trong mọi câu.',
            ],
            'Sau get, nếu từ đứng giữa là người thực hiện thì dùng to V. V3 chỉ dùng khi đó là vật được tác động, như get a new lock put. Vì vậy get đi được với cả hai dạng.',
          ),
        ],
      },
      practice: [
        ask(
          'I don’t cut my own hair. I ___ it cut every month.',
          'have',
          ['am', 'do', 'make'],
          'Không tự cắt nghĩa là thợ cắt giúp, nên dùng have + vật + V3: have it cut. Am và do không nhận tân ngữ rồi V3 theo mẫu này. Make đi với nguyên mẫu và mang nghĩa bắt, khiến.',
        ),
        ask(
          'We had our kitchen ___ last summer.',
          'painted',
          ['paint', 'painting', 'to paint'],
          'Kitchen là vật được sơn, nên sau had our kitchen là V3 painted. Paint nguyên mẫu chỉ dùng khi đứng giữa là người: had Tom paint. To paint và painting không theo mẫu này.',
        ),
        ask(
          'Câu nào cho biết Tom tự sửa xe?',
          'Tom repaired his car.',
          ['Tom had his car repaired.', 'Tom got his car repaired.', 'Tom is having his car repaired.'],
          'Repaired đứng ngay sau chủ ngữ và trước tân ngữ là câu chủ động, Tom tự tay làm. Ba câu còn lại đặt his car giữa have hoặc get và V3, tức là người khác sửa cho Tom.',
        ),
        ask(
          'Phần nào sai trong câu: “She is having her dress make for the party.”',
          'make',
          ['is having', 'her dress', 'for the party'],
          'Chiếc váy được may nên sau her dress phải là V3 made. Is having đúng, vì ở mẫu này have là động từ chỉ hành động nên dùng được thì tiếp diễn. For the party nêu dịp mặc váy.',
        ),
        ask(
          'Đổi sang phủ định: They had the roof repaired.',
          'They didn’t have the roof repaired.',
          [
            'They hadn’t the roof repaired.',
            'They didn’t had the roof repaired.',
            'They had not repaired the roof.',
          ],
          'Have ở mẫu này là động từ thường nên phủ định dùng didn’t have. “Didn’t had” chia quá khứ hai lần. Had not repaired the roof là quá khứ hoàn thành, nói rằng họ không tự sửa, nên khác nghĩa.',
        ),
        ask(
          'How often ___ your teeth checked?',
          'do you have',
          ['have you', 'are you have', 'do you be'],
          'How often hỏi thói quen, và nha sĩ là người khám, nên dùng do you have + vật + V3. Have you thiếu trợ động từ do. “Are you have” trộn be với have, còn “do you be” không nhận tân ngữ.',
        ),
        ask(
          'My laptop is broken. I must get it ___.',
          'fixed',
          ['fix', 'to fix', 'fixing'],
          'It chỉ chiếc laptop, vật được sửa, nên sau get it là V3 fixed. Get + to V chỉ dùng khi đứng giữa là người: get Nam to fix it. Fix để trơn không theo sau get.',
        ),
        ask(
          'Anna got her father ___ her to the airport.',
          'to drive',
          ['drive', 'drove', 'driven'],
          'Her father là người lái, nên sau get + người là to V: got her father to drive. Drive không to là mẫu của have. Driven dành cho vật hay người chịu tác động, còn drove đã chia thì.',
        ),
        ask(
          'The manager had his assistant ___ the guests.',
          'call',
          ['to call', 'calls', 'called to'],
          'Have + người + nguyên mẫu không to: had his assistant call. To call là mẫu của get, dễ nhầm vì hai động từ gần nghĩa. Calls đã chia nên không đứng sau his assistant ở đây.',
        ),
        ask(
          'Dịch: “Tôi bị lấy cắp ví ở ga.”',
          'I had my wallet stolen at the station.',
          [
            'I had stolen my wallet at the station.',
            'I was stolen my wallet at the station.',
            'I had my wallet stole at the station.',
          ],
          'Chuyện không may xảy ra với mình dùng had + vật + V3. “I was stolen” nghĩa là chính tôi bị lấy cắp. Had stolen biến tôi thành kẻ trộm. V3 của steal là stolen, không phải stole.',
        ),
        ask(
          'Chọn câu đúng về việc đang diễn ra tuần này.',
          'We’re having new windows put in.',
          [
            'We’re having put in new windows by us.',
            'We’re have new windows put in.',
            'We’re having new windows putting in.',
          ],
          'Thì tiếp diễn chia ở have: are having, rồi đến vật và V3 put. V3 của put vẫn là put nên không có putting. “We’re have” thiếu -ing, còn by us mâu thuẫn với ý nhờ người làm.',
        ),
        ask(
          'She hasn’t ___ her passport photo taken yet.',
          'had',
          ['have', 'having', 'been'],
          'Hasn’t là trợ động từ của hiện tại hoàn thành nên cần V3 của have là had. Phần sau là vật + V3: her passport photo taken. Been không nhận tân ngữ, còn have và having không đứng sau hasn’t.',
        ),
        ask(
          'Câu nào cùng nghĩa với “A man cleaned our windows for us”?',
          'We had our windows cleaned.',
          ['We cleaned our windows.', 'We had cleaned our windows.', 'We had our windows clean the man.'],
          'Người khác lau cửa cho chúng tôi, nên dùng have + vật + V3. We cleaned và we had cleaned đều nói rằng chính chúng tôi lau. Câu cuối khiến cửa sổ đi lau người đàn ông.',
        ),
        ask(
          'Vì sao “I had my hair cut” và “I had cut my hair” khác nghĩa?',
          'Câu đầu thợ cắt, câu sau tôi đã tự cắt.',
          [
            'Câu đầu tôi tự cắt, câu sau thợ cắt.',
            'Câu đầu ở tương lai, câu sau ở quá khứ.',
            'Câu đầu là mệnh lệnh, câu sau là câu kể.',
          ],
          'Vị trí của my hair quyết định. Đứng giữa had và cut, nó là vật được người khác cắt. Đứng sau cut, nó là tân ngữ của quá khứ hoàn thành had cut, với chủ ngữ tự làm.',
        ),
      ],
      tip: 'Have/get + vật + V3; have + người + V; get + người + to V.',
    },
  ],
});
