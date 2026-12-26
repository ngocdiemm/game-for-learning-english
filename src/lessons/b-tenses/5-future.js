/* B.V: Tương lai */
defineChapter('tenses', {
  id: 'future',
  title: 'Tương lai',
  blurb: 'Nói về dự định, dự đoán, lịch trình và việc sắp tới.',
  lessons: [
    {
      id: 'will',
      title: 'Will: quyết định, dự đoán',
      english: 'Future simple: will',
      goal: 'Bạn dùng will để quyết định tại chỗ, hứa, đề nghị giúp và dự đoán điều mình nghĩ.',
      cards: [
        {
          title: 'Sẽ, nhưng không phải lúc nào cũng will',
          text: `Tiếng Việt có một chữ “sẽ”, tiếng Anh có nhiều cách nói về tương lai. <b>Will</b> là cách đầu tiên, dùng khi bạn vừa quyết định hoặc nêu điều mình nghĩ về tương lai.
= S + will + V nguyên mẫu
> I’m thirsty. I’ll get some water. | Tôi khát. Tôi sẽ đi lấy nước.
> She will be happy. | Cô ấy sẽ vui.
! She will happy. | Thiếu be: will be happy.
! He will goes. | Sau will là nguyên mẫu: will go.`,
          check: ask(
            'I think Mai ___ the test. She is very good at maths.',
            'will pass',
            ['will passes', 'will to pass', 'passing'],
            'I think mở đầu một dự đoán theo ý mình nên dùng will. Sau will là động từ nguyên mẫu, không thêm -s dù chủ ngữ là Mai, và cũng không có to.',
          ),
        },
        {
          title: 'Phủ định và câu hỏi',
          text: `Will dùng chung cho mọi chủ ngữ, tự làm phủ định và câu hỏi.
= S + will not (won’t) + V
= Will + S + V?
> I won’t be late. | Tôi sẽ không đến muộn.
> Will it rain tomorrow? No, it won’t. | Mai trời có mưa không? Không.
> When will they arrive? | Khi nào họ sẽ đến?
! Do you will come? | Đảo will lên trước: Will you come?
! I don’t will tell him. | Dùng won’t: I won’t tell him.`,
          check: ask(
            'Câu phủ định của “They will help us.” là gì?',
            'They won’t help us.',
            ['They don’t will help us.', 'They willn’t help us.', 'They won’t to help us.'],
            'Will not viết tắt là won’t, không phải willn’t. Will tự phủ định nên không cần don’t. Sau won’t là động từ nguyên mẫu help, không có to.',
          ),
        },
        {
          title: 'Quyết định, hứa, đề nghị',
          text: `Dùng will khi quyết định <b>ngay lúc nói</b>, khi hứa, đề nghị giúp hoặc nhờ ai đó.
> The phone is ringing. I’ll answer it. | Điện thoại reo. Để tôi nghe.
> I won’t tell anybody. I promise. | Tôi sẽ không nói với ai. Tôi hứa.
> That bag is heavy. I’ll carry it. | Túi đó nặng. Để tôi xách.
> Will you open the door, please? | Bạn mở cửa giúp nhé?
! I open it for you. | Đề nghị giúp thì dùng I’ll open it for you.`,
          check: ask(
            '“These boxes are heavy!” Bạn muốn giúp ngay. Bạn nói gì?',
            'I’ll help you.',
            ['I help you.', 'I helped you.', 'I’ll helping you.'],
            'Bạn vừa nghe và đề nghị giúp ngay, nên dùng I’ll với động từ nguyên mẫu. “I help you” là lỗi dịch từng chữ, vì hiện tại đơn chỉ nói về thói quen.',
          ),
        },
        {
          title: 'Dự đoán theo suy nghĩ',
          text: `Will hay đi với các từ cho thấy đây là <b>ý kiến</b> của bạn: I think, I’m sure, I hope, probably (có lẽ), maybe.
> I’m sure you’ll like it. | Tôi chắc bạn sẽ thích.
> Maybe they’ll come later. | Có thể lát nữa họ sẽ đến.
Vị trí của probably: sau will, nhưng trước won’t.
> He will probably call. | Có lẽ anh ấy sẽ gọi.
> He probably won’t call. | Có lẽ anh ấy sẽ không gọi.
Để nói “tôi nghĩ là không”: I don’t think he’ll call.`,
          check: ask(
            'Chọn câu đúng để nói “Có lẽ Tom sẽ đến muộn”.',
            'Tom will probably be late.',
            ['Tom will probably late.', 'Tom will be probably lates.', 'Tom probably will to be late.'],
            'Late là tính từ nên sau will phải có be, và probably đứng ngay sau will. Bỏ be là lỗi hay gặp vì tiếng Việt chỉ nói “sẽ muộn”. Will không đi với to.',
          ),
        },
        {
          title: 'Sự thật tương lai và lưu ý',
          text: `Will cũng nói về điều chắc chắn sẽ đến mà không ai sắp đặt.
> She will be ten next month. | Tháng sau cô ấy mười tuổi.
Shall chỉ dùng với I và we, chủ yếu để hỏi ý kiến hoặc rủ, đề nghị.
> Shall I close the window? | Tôi đóng cửa sổ nhé?
> Shall we go? | Mình đi nhé?
! When you will come, call me. | Sau when chỉ tương lai dùng hiện tại: When you come, call me.
Kế hoạch đã có từ trước thì thường dùng be going to, sẽ học ở bài sau.`,
          check: ask(
            'Bạn muốn đề nghị mở cửa sổ giúp mọi người. Câu nào đúng?',
            'Shall I open the window?',
            ['Shall you open the window?', 'Shall I to open the window?', 'Do I will open the window?'],
            'Đề nghị mình làm gì giúp người khác dùng Shall I với động từ nguyên mẫu. Shall ở nghĩa này không đi với you. Will không dùng cùng do trong câu hỏi.',
          ),
        },
      ],
      story: {
        title: 'Trước quầy bắn bóng',
        lines: [
          [
            'Nam: “This game looks hard. I think I’<b>ll lose</b>.”',
            'Nam: “Trò này trông khó. Chắc mình thua mất.”',
          ],
          ['Lan: “No, you <b>won’t</b>. I’<b>ll show</b> you.”', 'Lan: “Không đâu. Để mình chỉ cho.”'],
          ['Nam: “<b>Will</b> you <b>hold</b> my drink, please?”', 'Nam: “Bạn cầm nước giúp mình nhé?”'],
          [
            'Lan: “Sure. <b>Shall</b> I <b>take</b> your bag too?”',
            'Lan: “Được. Mình cầm cả túi cho bạn nhé?”',
          ],
          ['Nam: “Thanks. It <b>won’t take</b> long, I promise.”', 'Nam: “Cảm ơn. Không lâu đâu, mình hứa.”'],
          ['Lan: “I’m sure you’<b>ll win</b> the big bear!”', 'Lan: “Mình chắc bạn sẽ thắng con gấu to!”'],
        ],
        checks: [
          ask(
            'Vì sao Lan nói “I’ll show you”?',
            'Lan vừa quyết định giúp ngay lúc nói',
            ['Lan chỉ cho Nam mỗi ngày', 'Lan đã chỉ xong cho Nam', 'Lan đang kể về một lịch trình'],
            'Lan nghe Nam lo lắng rồi mới đề nghị giúp, nên dùng I’ll. Thói quen hằng ngày dùng hiện tại đơn, còn việc đã xong dùng quá khứ hoặc hiện tại hoàn thành.',
          ),
          ask(
            'Từ nào cho biết câu cuối là dự đoán theo ý của Lan?',
            'I’m sure',
            ['the big bear', 'win', 'you'],
            'I’m sure cho thấy người nói nêu niềm tin của mình về tương lai, một dấu hiệu quen thuộc của will. Win chỉ là hành động và the big bear là phần thưởng.',
          ),
        ],
      },
      practice: [
        ask(
          'Don’t worry. I ___ you with your homework.',
          'will help',
          ['will helping', 'will to help', 'helped'],
          'Don’t worry đi kèm một lời hứa giúp đỡ, nên dùng will với động từ nguyên mẫu help. Sau will không có to hay -ing. Helped là việc đã qua.',
        ),
        ask(
          'My brother ___ eighteen next week.',
          'will be',
          ['will', 'will is', 'will has'],
          'Tuổi đi với be, và sau will là be nguyên mẫu. Chỉ viết will thì câu thiếu động từ. Is và has đều đã chia nên không đứng sau will.',
        ),
        ask(
          '___ your parents be at home tonight?',
          'Will',
          ['Are', 'Do', 'Does'],
          'Sau chủ ngữ là be nguyên mẫu nên từ đứng đầu phải là Will. Are sẽ không cần thêm be nữa. Do và does không dùng để hỏi với be.',
        ),
        ask(
          '“Will you call me tonight?” Chọn câu trả lời ngắn đúng.',
          'Yes, I will.',
          ['Yes, I’ll.', 'Yes, I do.', 'Yes, I call.'],
          'Câu hỏi có will nên trả lời ngắn lặp lại will. Trong câu trả lời ngắn khẳng định không viết tắt thành I’ll. Do không hợp với câu hỏi dùng will.',
        ),
        ask(
          'Bạn muốn giữ will. Phần nào phải sửa trong câu: “I’m sure he will comes to the party.”?',
          'comes',
          ['I’m sure', 'will', 'to the party'],
          'Sau will là động từ nguyên mẫu come với mọi chủ ngữ. Đuôi -s chỉ dùng ở hiện tại đơn với he, she, it. I’m sure là dấu hiệu dự đoán nên hợp với will.',
        ),
        ask(
          'Chọn câu dịch đúng: “Tôi nghĩ ngày mai trời sẽ nóng.”',
          'I think it will be hot tomorrow.',
          ['I think it will hot tomorrow.', 'I think tomorrow will hot.', 'I think it will is hot tomorrow.'],
          'Hot là tính từ nên cần be sau will, và nói về thời tiết thì chủ ngữ là it. “Will hot” dịch thẳng từ “sẽ nóng” nên thiếu động từ.',
        ),
        ask(
          'Chọn câu dịch đúng: “Có lẽ họ sẽ không đồng ý.”',
          'They probably won’t agree.',
          [
            'They don’t probably will agree.',
            'They probably not will agree.',
            'They won’t probably to agree.',
          ],
          'Probably đứng trước won’t, và sau won’t là agree nguyên mẫu. Will không dùng don’t để phủ định. Not không đứng trước will.',
        ),
        ask(
          'Tôi nghĩ cô ấy sẽ không thắng. Câu nào tự nhiên và đúng?',
          'I don’t think she’ll win.',
          ['I don’t think she wills win.', 'I not think she’ll win.', 'I don’t think she’ll wins.'],
          'Tiếng Anh thường đặt phủ định ở think rồi giữ she’ll win ở vế sau. Will không thêm -s, động từ sau nó cũng không thêm -s. Not cần don’t đi kèm think.',
        ),
        ask(
          'It’s cold in here. ___ I close the door?',
          'Shall',
          ['Am', 'Have', 'Was'],
          'Người nói đề nghị làm giúp nên dùng Shall I với động từ nguyên mẫu close. Am và was không đi với động từ nguyên mẫu. Have phải đi với V3.',
        ),
        ask(
          'Câu hỏi đúng cho “They will arrive at six.” là gì?',
          'What time will they arrive?',
          ['What time they will arrive?', 'What time do they will arrive?', 'What time will they arrives?'],
          'Will đứng trước chủ ngữ they trong câu hỏi, rồi đến arrive nguyên mẫu. Giữ they trước will là trật tự câu kể. Do không dùng cùng will.',
        ),
        ask(
          'Bồi bàn hỏi: “Tea or coffee?” Bạn chọn ngay. Câu nào đúng?',
          'I’ll have tea, please.',
          ['I’ll having tea, please.', 'I had tea, please.', 'I will to have tea, please.'],
          'Bạn quyết định ngay lúc được hỏi nên dùng I’ll với have nguyên mẫu. Had là việc đã qua. Sau will không có to và không có -ing.',
        ),
        ask(
          'Tìm câu SAI.',
          'She will angry with us.',
          ['She will be angry with us.', 'She won’t be angry with us.', 'Will she be angry with us?'],
          'Angry là tính từ nên sau will phải có be. Ba câu còn lại đều có be nguyên mẫu, dù là khẳng định, phủ định hay câu hỏi.',
        ),
        ask(
          'Vì sao nói “Oh, there is no milk. I’ll buy some.”?',
          'Người nói vừa quyết định khi thấy hết sữa',
          [
            'Người nói đã lên kế hoạch từ tuần trước',
            'Người nói mua sữa mỗi sáng',
            'Người nói đang đứng mua sữa',
          ],
          'Oh cho thấy người nói vừa phát hiện hết sữa rồi quyết định ngay, đúng chỗ dùng will. Thói quen thì dùng I buy, việc đang làm thì dùng I’m buying.',
        ),
        ask(
          'Tom: “It’s a secret.” Anna hứa giữ kín. Anna nói gì?',
          'I won’t tell anybody.',
          ['I don’t will tell anybody.', 'I didn’t tell anybody.', 'I won’t told anybody.'],
          'Lời hứa về tương lai dùng won’t với tell nguyên mẫu. Didn’t nói về việc đã qua, không phải lời hứa. Will không phủ định bằng don’t.',
        ),
      ],
      tip: 'Vừa quyết định, vừa hứa, vừa đoán: will và V nguyên mẫu.',
    },
    {
      id: 'going-to',
      title: 'Be going to',
      english: 'Be going to',
      goal: 'Bạn nói được dự định có từ trước và dự đoán dựa vào dấu hiệu, và chọn đúng giữa be going to và will.',
      cards: [
        {
          title: 'Đã định từ trước',
          text: `<b>Be going to</b> nói về dự định bạn <b>đã nghĩ đến trước</b> khi nói, giống “định”, “sắp” trong tiếng Việt.
= S + am / is / are + going to + V nguyên mẫu
> I’m going to learn to drive. | Tôi định học lái xe.
> They are going to move house. | Họ sắp chuyển nhà.
! I going to learn to drive. | Thiếu am.
! I’m going to learning. | Sau going to là động từ nguyên mẫu.`,
          check: ask(
            'We ___ visit our aunt this weekend. We told her last Monday.',
            'are going to',
            ['going to', 'is going to', 'are going'],
            'Họ đã báo từ thứ Hai nên đây là dự định có trước. We đi với are, và phải đủ cả going to trước visit. “We going to” thiếu be.',
          ),
        },
        {
          title: 'Phủ định và câu hỏi',
          text: `Be làm phủ định và câu hỏi, phần going to giữ nguyên.
= S + be + not + going to + V
= Am / Is / Are + S + going to + V?
> She isn’t going to come. | Cô ấy không định đến.
> Are you going to eat that? Yes, I am. | Bạn định ăn cái đó à? Ừ.
> What are you going to do? | Bạn định làm gì?
! Do you going to buy it? | Dùng are: Are you going to buy it?`,
          check: ask(
            'What ___ wear to the party?',
            'are you going to',
            ['do you going to', 'you are going to', 'are you going'],
            'Câu hỏi đưa are lên trước you và giữ going to trước wear. Do không đi với going to. “You are going to” là trật tự câu kể, chưa phải câu hỏi.',
          ),
        },
        {
          title: 'Dự đoán khi thấy dấu hiệu',
          text: `Khi <b>bây giờ đã có dấu hiệu</b> cho thấy điều sắp xảy ra, dùng be going to.
> Look at those clouds! It’s going to rain. | Nhìn mây kìa! Trời sắp mưa rồi.
> He’s going too fast. He’s going to fall. | Cậu ấy chạy nhanh quá. Sắp ngã mất.
> She is going to have a baby. | Cô ấy sắp có em bé.
Dấu hiệu hay gặp: look, watch out, be careful, hoặc một việc bạn đang thấy trước mắt.`,
          check: ask(
            'Watch out! That glass is on the edge of the table. It ___!',
            'is going to fall',
            ['is going to falling', 'going to fall', 'falls going'],
            'Chiếc ly ở mép bàn là dấu hiệu thấy ngay trước mắt, nên dùng is going to. Sau going to là fall nguyên mẫu, và không được bỏ is.',
          ),
        },
        {
          title: 'Will hay be going to',
          text: `Hỏi mình: quyết định có từ bao giờ, và dự đoán dựa vào đâu?
# will | be going to
# quyết định lúc nói | định từ trước
# đoán theo ý kiến | đoán theo dấu hiệu
# hứa, đề nghị giúp | kế hoạch, ý định
> There’s no bread. Oh, I’ll get some. | Hết bánh mì. Ồ, để tôi đi mua.
> There’s no bread. I know, I’m going to get some. | Hết bánh mì. Tôi biết, tôi định đi mua đây.
Khi chỉ dự đoán chung, nhiều câu dùng được cả hai.`,
          check: ask(
            'Mẹ: “The light in the kitchen is broken.” Bố đã mua sẵn bóng đèn từ sáng. Bố nói gì?',
            'I know. I’m going to change it.',
            [
              'I know. I going to change it.',
              'I know. I’m going to changing it.',
              'I know. I’m go to change it.',
            ],
            'Bố đã biết và đã mua bóng đèn, nên đây là dự định có trước: be going to. Câu cần đủ am, going to và động từ nguyên mẫu change.',
          ),
        },
        {
          title: 'Những điểm cần để ý',
          text: `Với go, có thể nói going to go hoặc gọn hơn là going.
> We’re going to go to Hue. | Chúng tôi định đi Huế.
> We’re going to Hue. | Chúng tôi sắp đi Huế.
Trong hội thoại, going to hay đọc thành <b>gonna</b>. Bạn nên hiểu khi nghe, nhưng khi viết bài thì viết going to.
Tính từ vẫn cần be:
! It’s going to cold. | Sửa thành It’s going to be cold.
! She’s going to is late. | Dùng be nguyên mẫu: going to be late.`,
          check: ask(
            'Chọn câu đúng để nói “Bộ phim này sắp dài đấy”.',
            'This film is going to be long.',
            ['This film is going to long.', 'This film is going to is long.', 'This film going to be long.'],
            'Long là tính từ nên sau going to cần be nguyên mẫu. Is không đứng sau to. Câu cuối cùng thiếu is trước going, mà be going to luôn cần be.',
          ),
        },
      ],
      story: {
        title: 'Kế hoạch tối thứ Bảy',
        lines: [
          ['Minh: “What <b>are</b> you <b>going to do</b> on Saturday?”', 'Minh: “Thứ Bảy bạn định làm gì?”'],
          [
            'Anna: “I’<b>m going to take</b> my cousins to the funfair.”',
            'Anna: “Mình định đưa các em họ đi hội chợ.”',
          ],
          ['Minh: “Look at the sky. It’<b>s going to rain</b> soon.”', 'Minh: “Nhìn trời kìa. Sắp mưa rồi.”'],
          ['Anna: “Oh no, and I don’t have an umbrella!”', 'Anna: “Ôi không, mình lại không có ô!”'],
          [
            'Minh: “I have two. I’<b>ll give</b> you one.”',
            'Minh: “Mình có hai cái. Để mình đưa bạn một cái.”',
          ],
          [
            'Anna: “Thanks! We <b>aren’t going to stay</b> late.”',
            'Anna: “Cảm ơn! Bọn mình không định ở lại muộn đâu.”',
          ],
        ],
        checks: [
          ask(
            'Vì sao Minh nói “I’ll give you one” mà không dùng be going to?',
            'Minh vừa quyết định khi biết Anna không có ô',
            [
              'Minh đã định cho Anna ô từ tuần trước',
              'Minh thấy dấu hiệu trời sắp mưa',
              'Vì give không đi với be going to',
            ],
            'Trước đó Minh chưa biết Anna thiếu ô, nên quyết định xuất hiện ngay lúc nói và dùng I’ll. Give vẫn đi được với be going to nếu đã định từ trước.',
          ),
          ask(
            'Dấu hiệu nào khiến Minh nói “It’s going to rain”?',
            'Bầu trời Minh đang nhìn thấy',
            ['Lời hứa của Anna', 'Lịch chiếu phim', 'Thói quen mỗi thứ Bảy'],
            'Look at the sky cho thấy Minh dựa vào điều đang ở trước mắt. Dự đoán có dấu hiệu như vậy dùng be going to, còn dự đoán theo ý kiến thường dùng will.',
          ),
        ],
      },
      practice: [
        ask(
          'She ___ buy a new bike. She already has the money.',
          'is going to',
          ['going to', 'are going to', 'goes to'],
          'Đã có sẵn tiền cho thấy dự định từ trước, và she đi với is. “She going to” thiếu be. Goes to không diễn tả dự định.',
        ),
        ask(
          'Câu phủ định của “They are going to sell the car.” là gì?',
          'They aren’t going to sell the car.',
          [
            'They don’t going to sell the car.',
            'They are going not sell the car.',
            'They won’t going to sell the car.',
          ],
          'Not gắn vào be thành aren’t, còn going to sell giữ nguyên. Don’t và won’t không đi với going to, vì câu này đã có be làm nhiệm vụ đó.',
        ),
        ask(
          '___ Tom going to study in Hue?',
          'Is',
          ['Does', 'Will', 'Are'],
          'Phía sau có going to study nên câu hỏi mở đầu bằng be, và Tom là một người nên chọn Is. Does và will phải đi với động từ nguyên mẫu, không đi với going.',
        ),
        ask(
          '“Are you going to cook tonight?” Chọn câu trả lời ngắn đúng.',
          'No, I’m not.',
          ['No, I don’t.', 'No, I’m not going.', 'No, I amn’t.'],
          'Câu hỏi bắt đầu bằng are nên trả lời bằng be: I’m not. Don’t dành cho câu hỏi với do. Am not không viết tắt thành amn’t trong tiếng Anh chuẩn.',
        ),
        ask(
          'Phần nào sai trong câu: “My parents is going to visit us in May.”?',
          'is',
          ['going to', 'visit', 'in May'],
          'My parents là hai người (they) nên be phải là are. Going to visit và thời gian in May đều đúng. Be trong cụm này luôn chia theo chủ ngữ.',
        ),
        ask(
          'Look! The baby is very close to the water. She ___ in!',
          'is going to fall',
          ['going to fall', 'is going to falls', 'is go to fall'],
          'Look và em bé ở sát mép nước là dấu hiệu trước mắt, nên dùng is going to với fall nguyên mẫu. Bỏ is hoặc thêm -s vào fall đều sai cấu trúc.',
        ),
        ask(
          'Chọn câu dịch đúng: “Năm sau tôi định đổi việc.”',
          'I’m going to change jobs next year.',
          [
            'I going to change jobs next year.',
            'I’m going change jobs next year.',
            'I’m going to changing jobs next year.',
          ],
          'Chữ “định” ứng với be going to, cần đủ am, going, to và động từ nguyên mẫu change. Mỗi câu sai đều thiếu một phần hoặc dùng sai dạng V-ing.',
        ),
        ask(
          '“Why do you have paint?” Câu trả lời nào cho thấy kế hoạch có sẵn?',
          'I’m going to paint my room.',
          ['I painted my room last year.', 'I paint my room every summer.', 'I have never painted my room.'],
          'Người nói đã mua sơn, nên be going to cho biết ý định có trước lúc được hỏi. Các câu còn lại kể việc đã qua, thói quen hoặc trải nghiệm.',
        ),
        ask(
          'Trong tình huống nào nên nói “I’ll get it” thay vì “I’m going to get it”?',
          'Chuông cửa vừa reo và bạn quyết định ra mở',
          [
            'Bạn kể kế hoạch đã nghĩ cả tuần',
            'Bạn thấy dấu hiệu trời sắp mưa',
            'Bạn nói về thói quen mỗi sáng',
          ],
          'Chuông vừa reo, bạn quyết định ngay lúc đó nên dùng will. Kế hoạch đã nghĩ từ trước và dự đoán có dấu hiệu thì hợp với be going to.',
        ),
        ask(
          'It’s going to ___ very hot this afternoon.',
          'be',
          ['is', 'being', 'been'],
          'Hot là tính từ nên cần be, và sau going to là nguyên mẫu. Is đã chia nên không đứng sau to. Being và been không phải nguyên mẫu.',
        ),
        ask(
          'Tìm câu SAI.',
          'Where you are going to stay?',
          ['Where are you going to stay?', 'Are you going to stay here?', 'You are going to stay here.'],
          'Trong câu hỏi, are phải đứng trước you, kể cả khi có where. Câu sai giữ trật tự của câu kể. Hai câu hỏi còn lại đều đảo are đúng chỗ.',
        ),
        ask(
          'Vì sao dùng be going to trong câu “I feel terrible. I’m going to be sick.”?',
          'Người nói đang cảm thấy dấu hiệu rõ ràng',
          ['Người nói vừa hứa với bạn', 'Người nói kể một thói quen', 'Người nói đề nghị giúp ai đó'],
          'I feel terrible là dấu hiệu ở hiện tại cho biết điều sắp xảy ra. Bị ốm không phải một kế hoạch, nên đây là cách dùng để dự đoán của be going to.',
        ),
        ask(
          'How long ___ in Da Nang?',
          'are they going to stay',
          ['they are going to stay', 'do they going to stay', 'are they going to staying'],
          'Sau how long, are đứng trước they, rồi going to và stay nguyên mẫu. Do không đi với going to. “They are” là trật tự của câu kể.',
        ),
        ask(
          'Nam ___ come with us tonight. He told me yesterday that he wants to stay home.',
          'isn’t going to',
          ['doesn’t going to', 'not going to', 'aren’t going to'],
          'Nam đã có ý định ở nhà từ hôm qua, nên phủ định bằng isn’t going to. Doesn’t không đi với going to, not một mình thì thiếu is, còn aren’t không hợp với Nam.',
        ),
      ],
      tip: 'Đã định sẵn hoặc đã thấy dấu hiệu: be going to.',
    },
    {
      id: 'present-for-future',
      title: 'Hiện tại nói tương lai',
      english: 'Present tenses for the future',
      goal: 'Bạn dùng hiện tại tiếp diễn cho cuộc hẹn đã sắp xếp và hiện tại đơn cho lịch trình cố định.',
      cards: [
        {
          title: 'Thì hiện tại cũng nói tương lai',
          text: `Tiếng Việt nói “Mai tôi gặp Lan”, không cần “sẽ”. Tiếng Anh cũng có thể dùng thì hiện tại khi việc tương lai đã được sắp đặt.
- Cuộc hẹn của người: hiện tại tiếp diễn.
- Lịch tàu xe, giờ học, giờ chiếu: hiện tại đơn.
> I’m meeting Lan tomorrow. | Mai tôi gặp Lan.
> The train leaves at six tomorrow. | Mai tàu chạy lúc sáu giờ.
! I meet Lan tomorrow. | Cuộc hẹn riêng thì dùng I’m meeting Lan.`,
          check: ask(
            'Câu nào nói về tương lai?',
            'I’m seeing the doctor on Friday.',
            ['I’m reading now.', 'I see the doctor every year.', 'I saw the doctor on Friday.'],
            'On Friday đi với hiện tại tiếp diễn cho biết một cuộc hẹn sắp tới. Now cho biết việc đang diễn ra, every year là thói quen, còn saw là chuyện đã qua.',
          ),
        },
        {
          title: 'Cuộc hẹn đã sắp xếp',
          text: `Dùng hiện tại tiếp diễn khi đã <b>hẹn với ai, đặt vé, chốt giờ</b>. Câu thường có thời gian tương lai.
= S + am / is / are + V-ing + thời gian tương lai
> We’re flying to Hue on Sunday. | Chủ nhật chúng tôi bay đi Huế.
> She isn’t working tomorrow. | Mai cô ấy không đi làm.
> What are you doing tonight? | Tối nay bạn làm gì?
! We flying to Hue on Sunday. | Thiếu are.
Hay gặp với go, come, meet, leave, have (ăn, tổ chức), see.`,
          check: ask(
            'We ___ dinner with Tom at seven tonight. I booked a table.',
            'are having',
            ['having', 'have had', 'are have'],
            'Đã đặt bàn và chốt giờ nên đây là cuộc hẹn đã sắp xếp, dùng are having. Chỉ viết having thì thiếu be. Have had nói về việc đã xảy ra.',
          ),
        },
        {
          title: 'Lịch trình cố định',
          text: `Dùng hiện tại đơn cho lịch chung mà bạn không tự đặt ra: tàu, xe, máy bay, phim, lớp học, cửa hàng.
= S + V / V-s + giờ hoặc ngày trong lịch
> The film starts at eight tonight. | Tối nay phim bắt đầu lúc tám giờ.
> What time does the bus leave tomorrow? | Mai xe buýt chạy lúc mấy giờ?
> The school year ends in May. | Năm học kết thúc vào tháng Năm.
Hay gặp với start, end, open, close, leave, arrive.
! The film start at eight. | The film là it, nên cần starts.`,
          check: ask(
            'Hurry up! The last bus ___ at ten tonight. Look at the timetable.',
            'leaves',
            ['leave', 'leaving', 'has left'],
            'Timetable là lịch trình cố định nên dùng hiện tại đơn, và the last bus là it nên thêm -s. Leaving thiếu be. Has left nghĩa là xe đã đi rồi.',
          ),
        },
        {
          title: 'So với be going to',
          text: `Hai cách nói rất gần nhau, khác ở chỗ đã sắp xếp hay mới chỉ định.
# be going to | hiện tại tiếp diễn
# ý định trong đầu | đã hẹn, đã đặt
> I’m going to call Mai. | Tôi định gọi cho Mai.
> I’m meeting Mai at six. | Sáu giờ tôi gặp Mai. (đã hẹn)
Việc không ai sắp đặt được thì không dùng hiện tại tiếp diễn.
! It’s raining tomorrow. | Không ai hẹn với mưa. Dùng It’s going to rain hoặc It will rain tomorrow.`,
          check: ask(
            'Chọn câu đúng về thời tiết ngày mai.',
            'It’s going to snow tomorrow.',
            ['It’s snowing tomorrow.', 'It going to snow tomorrow.', 'It will snowing tomorrow.'],
            'Thời tiết không thể sắp xếp như cuộc hẹn nên không dùng hiện tại tiếp diễn cho ngày mai. Be going to cần đủ is, còn sau will là snow nguyên mẫu.',
          ),
        },
        {
          title: 'Sau when, before, until',
          text: `Sau when, before, after, until, as soon as (ngay khi), động từ nói về tương lai vẫn ở <b>hiện tại đơn</b>, không dùng will.
= S + will + V + when + S + V hiện tại
> I’ll call you when I get home. | Khi về đến nhà tôi sẽ gọi bạn.
> Wait here until she comes. | Đợi ở đây đến khi cô ấy đến.
! I’ll call you when I will get home. | Bỏ will ở vế sau when.
Vài cụm khác: be about to + V (sắp, ngay bây giờ).
> The show is about to start. | Buổi diễn sắp bắt đầu.`,
          check: ask(
            'I’ll tell her when she ___ back.',
            'comes',
            ['will come', 'come', 'will comes'],
            'Sau when nói về tương lai, tiếng Anh dùng hiện tại đơn, và she cần comes. Will đã có ở vế chính nên không lặp lại, dù tiếng Việt có thể nói “khi cô ấy sẽ về”.',
          ),
        },
      ],
      story: {
        title: 'Tin nhắn chiều thứ Sáu',
        lines: [
          ['Lan: “What <b>are</b> you <b>doing</b> tonight?”', 'Lan: “Tối nay bạn làm gì?”'],
          [
            'Nam: “I’<b>m meeting</b> Tom at the funfair at seven.”',
            'Nam: “Mình gặp Tom ở hội chợ lúc bảy giờ.”',
          ],
          [
            'Lan: “Great! The light show <b>starts</b> at eight.”',
            'Lan: “Tuyệt! Buổi diễn ánh sáng bắt đầu lúc tám giờ.”',
          ],
          [
            'Nam: “And the last bus <b>leaves</b> at half past ten.”',
            'Nam: “Còn chuyến xe buýt cuối chạy lúc mười rưỡi.”',
          ],
          ['Lan: “I’ll come when I <b>finish</b> work.”', 'Lan: “Mình sẽ đến khi xong việc.”'],
          [
            'Nam: “OK. We’ll wait until you <b>get</b> there.”',
            'Nam: “Được. Bọn mình sẽ đợi đến khi bạn tới.”',
          ],
        ],
        checks: [
          ask(
            'Vì sao Nam nói “I’m meeting” nhưng lại nói “the last bus leaves”?',
            'Gặp Tom là cuộc hẹn riêng, xe buýt chạy theo lịch chung',
            [
              'Gặp Tom đang diễn ra, xe buýt đã chạy',
              'Gặp Tom là thói quen, xe buýt là dự đoán',
              'Vì bus không đi với V-ing',
            ],
            'Cuộc hẹn đã sắp xếp giữa người với người dùng hiện tại tiếp diễn. Giờ xe là lịch trình cố định nên dùng hiện tại đơn. Cả hai đều nói về tối nay, chưa xảy ra.',
          ),
          ask(
            'Vì sao không nói “when I will finish work”?',
            'Sau when chỉ tương lai dùng hiện tại đơn',
            ['Vì finish không đi với will', 'Vì Lan đã xong việc rồi', 'Vì câu này nói về thói quen'],
            'Will đã nằm ở vế chính I’ll come, còn mệnh đề sau when dùng hiện tại đơn. Finish vẫn đi với will trong câu khác, ví dụ I’ll finish soon.',
          ),
        ],
      },
      practice: [
        ask(
          'I ___ my grandparents this Sunday. They are waiting for me.',
          'am visiting',
          ['visiting', 'visited', 'am visit'],
          'Ông bà đang chờ nên đây là chuyến thăm đã hẹn, dùng am visiting với this Sunday. Visiting một mình thiếu be, am visit thiếu -ing, còn visited là việc đã qua.',
        ),
        ask(
          'The museum ___ at nine tomorrow morning.',
          'opens',
          ['open', 'opening', 'is opens'],
          'Giờ mở cửa là lịch cố định nên dùng hiện tại đơn, và the museum là it nên có -s. Open thiếu -s, còn opening thiếu be nên không thành câu.',
        ),
        ask(
          'What time ___ your plane ___ tomorrow?',
          'does / leave',
          ['do / leave', 'does / leaves', 'is / leave'],
          'Giờ bay theo lịch nên hỏi bằng hiện tại đơn, your plane đi với does và động từ về nguyên mẫu. Khi đã có does thì leave không thêm -s.',
        ),
        ask(
          'Phần nào sai trong câu: “We are have a party on Saturday.”?',
          'have',
          ['We', 'a party', 'on Saturday'],
          'Sau are cần V-ing, nên phải là having: buổi tiệc đã được sắp xếp cho thứ Bảy. Are đứng cạnh động từ nguyên mẫu là lỗi hay gặp.',
        ),
        ask(
          'Chọn câu dịch đúng: “Ngày mai Minh không đi làm.” (lịch đã chốt)',
          'Minh isn’t working tomorrow.',
          ['Minh not working tomorrow.', 'Minh isn’t work tomorrow.', 'Minh don’t work tomorrow.'],
          'Việc đã sắp xếp cho ngày mai dùng isn’t working. “Not working” thiếu is, “isn’t work” thiếu -ing. Don’t không đi với Minh.',
        ),
        ask(
          'Please wait here until the doctor ___ you.',
          'calls',
          ['will call', 'call', 'will calls'],
          'Sau until nói về tương lai ta dùng hiện tại đơn, và the doctor cần calls. Will không đứng ở vế này, dù ý là việc gọi chưa xảy ra.',
        ),
        ask(
          'Câu “Anna is leaving at five.” nói về tương lai khi nào?',
          'Khi bây giờ mới ba giờ và Anna đã có kế hoạch',
          ['Khi Anna đang bước ra cửa', 'Khi Anna ngày nào cũng về lúc năm giờ', 'Khi Anna đã về từ năm giờ'],
          'Mốc at five còn ở phía trước nên is leaving là việc đã sắp xếp. Nếu ngày nào cũng vậy thì dùng leaves, còn việc đã xong thì dùng left.',
        ),
        ask(
          'Hurry! The film ___. Everyone is already sitting down.',
          'is about to start',
          ['is about start', 'about to start', 'is about to starting'],
          'Mọi người đã ngồi vào chỗ nên phim sắp bắt đầu ngay, dùng be about to với động từ nguyên mẫu. Câu đúng cần đủ is, about và to.',
        ),
        ask(
          'Tìm câu SAI.',
          'It is raining next Monday.',
          [
            'I am working next Monday.',
            'The course starts next Monday.',
            'It will probably rain next Monday.',
          ],
          'Không ai sắp xếp được mưa nên không dùng hiện tại tiếp diễn cho tương lai. I am working là lịch đã chốt, the course starts là lịch chung, will là dự đoán.',
        ),
        ask(
          '___ you doing anything on Saturday night? I have two tickets for a concert.',
          'Are',
          ['Do', 'Will', 'Did'],
          'Phía sau có doing nên câu hỏi về kế hoạch cuối tuần mở đầu bằng Are. Do, will và did đều phải đi với động từ nguyên mẫu.',
        ),
        ask(
          'As soon as I ___ the money, I ___ you.',
          'get / will pay',
          ['will get / will pay', 'will get / pay', 'got / will pay'],
          'Sau as soon as dùng hiện tại đơn get, còn vế chính nói về tương lai nên dùng will pay. Để will ở cả hai vế là lỗi dịch thẳng từ tiếng Việt.',
        ),
        ask(
          'Our English lesson ___ at half past three every Monday, so next Monday we can meet at four.',
          'finishes',
          ['finish', 'finishing', 'is finish'],
          'Giờ học là lịch cố định và our lesson là it nên dùng finishes, động từ kết thúc bằng -sh thêm -es. “Is finish” ghép be với động từ nguyên mẫu.',
        ),
        ask(
          'Vì sao nói “I’m getting married in June”?',
          'Đám cưới đã được sắp xếp',
          [
            'Đám cưới đang diễn ra lúc nói',
            'Đám cưới là việc lặp lại mỗi tháng Sáu',
            'Đám cưới đã xong từ tháng Sáu',
          ],
          'In June là mốc phía trước, và một đám cưới cần đặt chỗ, mời khách từ sớm. Hiện tại tiếp diễn hợp với việc tương lai đã được sắp xếp như vậy.',
        ),
        ask(
          'The train ___ at 9:15, so we ___ at the station at nine. Tom arranged it.',
          'leaves / are meeting',
          ['leave / are meeting', 'leaves / meeting', 'leaving / meet'],
          'Giờ tàu là lịch chung nên dùng leaves. Tom đã hẹn mọi người, nên cuộc gặp dùng are meeting. Leave thiếu -s, còn meeting một mình thiếu are.',
        ),
      ],
      tip: 'Hẹn với người: be V-ing. Lịch tàu xe: hiện tại đơn.',
    },
    {
      id: 'future-continuous',
      title: 'Lúc đó sẽ đang làm',
      english: 'Future continuous',
      goal: 'Bạn nói được việc sẽ đang diễn ra tại một thời điểm trong tương lai và hỏi kế hoạch của người khác một cách lịch sự.',
      cards: [
        {
          title: 'Đang diễn ra ở tương lai',
          text: `Tương lai tiếp diễn nói về việc <b>sẽ đang diễn ra</b> tại một lúc trong tương lai. Việc bắt đầu trước lúc đó và chưa xong.
> At eight tonight, I’ll be watching the show. | Tám giờ tối nay tôi sẽ đang xem buổi diễn.
> This time tomorrow, we’ll be flying to Hue. | Giờ này ngày mai chúng tôi sẽ đang bay đến Huế.
# Lúc nào | Dạng
# lúc đó hôm qua | was V-ing
# bây giờ | am, is, are V-ing
# lúc đó ngày mai | will be V-ing`,
          check: ask(
            'This time tomorrow, I ___ on the beach!',
            'will be lying',
            ['will lying', 'am lie', 'was lying'],
            'This time tomorrow chỉ một điểm tương lai mà việc đang diễn ra, nên dùng will be lying. “Will lying” thiếu be. Was lying là chuyện đã qua.',
          ),
        },
        {
          title: 'Cách tạo câu',
          text: `Will be giống nhau cho mọi chủ ngữ, theo sau là V-ing.
= S + will + be + V-ing
= S + won’t + be + V-ing
= Will + S + be + V-ing?
> She won’t be working at nine. | Lúc chín giờ cô ấy sẽ không làm việc.
> Will you be sleeping at ten? | Lúc mười giờ bạn có đang ngủ không?
! I will be sleep at ten. | Thiếu -ing.
! He will is sleeping. | Sau will là be nguyên mẫu.`,
          check: ask(
            'Don’t call at seven. We ___ dinner.',
            'will be having',
            ['will be have', 'will having', 'will are having'],
            'Lúc bảy giờ bữa tối đang diễn ra nên không tiện nghe máy, vì vậy dùng will be having. Sau will là be, không phải are, và sau be là V-ing.',
          ),
        },
        {
          title: 'So với will V',
          text: `Will V kể việc trọn vẹn hoặc quyết định. Will be V-ing cho thấy việc đang dở ở lúc đó.
> When you arrive, I’ll make tea. | Khi bạn đến, tôi sẽ pha trà. (đến rồi mới pha)
> When you arrive, I’ll be making tea. | Khi bạn đến, tôi sẽ đang pha trà. (đã pha từ trước đó)
Dấu hiệu: at this time tomorrow, at nine tonight, this time next week, all evening, when + hiện tại đơn.
! When you will arrive, I’ll be cooking. | Sau when dùng arrive.`,
          check: ask(
            '“When we get there, they’ll be dancing.” nghĩa là gì?',
            'Họ bắt đầu nhảy trước khi chúng tôi đến',
            [
              'Chúng tôi đến rồi họ mới bắt đầu nhảy',
              'Họ nhảy xong trước khi chúng tôi đến',
              'Họ sẽ không nhảy',
            ],
            'Will be dancing cho biết lúc chúng tôi đến, việc nhảy đang dở, nên nó phải bắt đầu từ trước. Nếu đến rồi mới nhảy, câu sẽ là they’ll dance.',
          ),
        },
        {
          title: 'Việc theo lịch, hỏi lịch sự',
          text: `Thì này còn dùng cho việc <b>đằng nào cũng xảy ra</b> theo lịch bình thường.
> I’ll be seeing Tom at work, so I’ll tell him. | Ở chỗ làm tôi sẽ gặp Tom, nên tôi sẽ nói với anh ấy.
Vì vậy, nó giúp hỏi kế hoạch của người khác nhẹ nhàng, không gây áp lực.
> Will you be using the car tonight? | Tối nay bạn có dùng xe không?
Câu Will you use...? dễ nghe như đang nhờ hoặc yêu cầu, còn Will you be using...? chỉ hỏi kế hoạch.`,
          check: ask(
            'Bạn muốn hỏi lịch của bạn cùng phòng để mượn bàn. Câu nào đúng?',
            'Will you be using the desk tonight?',
            [
              'Will you using the desk tonight?',
              'Will you be use the desk tonight?',
              'Do you will be using the desk tonight?',
            ],
            'Hỏi kế hoạch lịch sự bằng Will you be using. Thiếu be hoặc thiếu -ing đều sai. Will tự đảo lên trước chủ ngữ nên không cần do.',
          ),
        },
        {
          title: 'Trường hợp cần tránh',
          text: `Động từ trạng thái (know, like, want, need, be) không dùng dạng tiếp diễn, kể cả ở tương lai.
> You’ll know the answer tomorrow. | Mai bạn sẽ biết câu trả lời.
! You’ll be knowing the answer tomorrow. | Dùng will know.
Đang quyết định hoặc hứa thì vẫn dùng will V:
> I’m cold. I’ll close the window. | Tôi lạnh. Để tôi đóng cửa sổ.
! I’m cold. I’ll be closing the window. | Đây là quyết định lúc nói, không phải việc đang dở.`,
          check: ask(
            'This time next year, she ___ a lot of English words.',
            'will know',
            ['will be knowing', 'will knows', 'will be know'],
            'Know chỉ trạng thái nên không dùng tiếp diễn, dù có this time next year. Sau will là nguyên mẫu know, không thêm -s. “Will be know” ghép sai hai cấu trúc.',
          ),
        },
      ],
      story: {
        title: 'Giờ này ngày mai',
        lines: [
          [
            'Tomorrow is the first night of the funfair, and everybody has a job.',
            'Ngày mai là đêm đầu tiên của hội chợ, ai cũng có việc.',
          ],
          ['At seven, Anna <b>will be selling</b> tickets.', 'Lúc bảy giờ Anna sẽ đang bán vé.'],
          [
            'Tom and Minh <b>will be helping</b> people onto the big wheel.',
            'Tom và Minh sẽ đang giúp mọi người lên vòng quay lớn.',
          ],
          [
            '“And you, Nam? What <b>will</b> you <b>be doing</b>?” asks the manager.',
            '“Còn Nam? Lúc đó em sẽ làm gì?” người quản lý hỏi.',
          ],
          ['“I <b>won’t be working</b>. I have an exam.”', '“Em sẽ không làm việc. Em có bài thi.”'],
          [
            '“So this time tomorrow, you’<b>ll be writing</b> and we’<b>ll be dancing</b>!”',
            '“Vậy giờ này ngày mai em sẽ đang viết bài, còn chúng tôi đang nhảy!”',
          ],
        ],
        checks: [
          ask(
            'Vì sao câu thứ hai dùng will be selling?',
            'Vì lúc bảy giờ việc bán vé đang diễn ra',
            ['Vì Anna vừa quyết định bán vé', 'Vì việc bán vé xong trước bảy giờ', 'Vì Anna bán vé lúc này'],
            'At seven là một điểm của ngày mai, và việc bán vé kéo dài qua điểm đó. Quyết định vừa nảy ra thì dùng will sell, còn việc đang làm bây giờ thì dùng is selling.',
          ),
          ask(
            'Nếu kể lại vào ngày hôm sau, “At seven, Anna will be selling tickets” đổi thế nào?',
            'At seven, Anna was selling tickets.',
            [
              'At seven, Anna is selling tickets.',
              'At seven, Anna will selling tickets.',
              'At seven, Anna was sell tickets.',
            ],
            'Khi mốc bảy giờ đã qua, will be đổi thành was, còn selling giữ nguyên. Is nói về hiện tại, và “was sell” thiếu -ing nên không phải thì tiếp diễn.',
          ),
        ],
      },
      practice: [
        ask(
          'At this time next week, they ___ in the mountains.',
          'will be walking',
          ['will walking', 'will be walk', 'were walking'],
          'At this time next week là một điểm tương lai nên dùng will be walking. Thiếu be hoặc -ing đều sai cấu trúc. Were walking dành cho một lúc đã qua.',
        ),
        ask(
          'Câu phủ định của “He will be waiting.” là gì?',
          'He won’t be waiting.',
          ['He won’t waiting.', 'He will be not wait.', 'He doesn’t will be waiting.'],
          'Will not viết tắt thành won’t, còn be waiting giữ nguyên. Bỏ be thì mất một phần của thì. Doesn’t không dùng cùng will.',
        ),
        ask(
          '___ you be working on Sunday morning?',
          'Will',
          ['Are', 'Do', 'Did'],
          'Phía sau có be working, mà be ở dạng nguyên mẫu chỉ đi sau will. Are you working thì không có thêm be. Do và did không đi với cấu trúc này.',
        ),
        ask(
          'Lúc chín giờ mai bài thi đang diễn ra. Phần nào sai trong câu: “At nine tomorrow I will be take an exam.”?',
          'take',
          ['At nine', 'will be', 'an exam'],
          'Sau will be cần V-ing, nên phải là taking. Lúc chín giờ bài thi đang diễn ra, nên phần will be và mốc giờ đều đúng.',
        ),
        ask(
          'Chọn câu dịch đúng: “Giờ này ngày mai chúng tôi sẽ đang ăn mừng.”',
          'This time tomorrow we will be celebrating.',
          [
            'This time tomorrow we will celebrating.',
            'This time tomorrow we are be celebrating.',
            'This time tomorrow we were celebrating.',
          ],
          '“Sẽ đang” tương ứng với will be và V-ing. “Will celebrating” thiếu be, dù tiếng Việt chỉ có hai chữ “sẽ đang”. Were celebrating nói về quá khứ.',
        ),
        ask(
          'Don’t phone Lan between two and four. She ___.',
          'will be studying',
          ['will be study', 'studied', 'will studying'],
          'Từ hai đến bốn giờ việc học đang diễn ra, nên Lan không nghe máy được. Will be studying cần đủ be và -ing. Studied là chuyện đã qua.',
        ),
        ask(
          'Khách đến lúc bảy giờ, mẹ nấu ăn từ sáu giờ đến tám giờ. Câu nào đúng?',
          'When the guests arrive, Mum will be cooking.',
          [
            'When the guests will arrive, Mum will be cooking.',
            'When the guests arrive, Mum will be cook.',
            'When the guests arrive, Mum was cooking.',
          ],
          'Lúc bảy giờ mẹ đang nấu dở nên dùng will be cooking. Sau when chỉ tương lai dùng hiện tại đơn arrive, không có will. Was cooking không khớp với việc chưa xảy ra.',
        ),
        ask(
          'I ___ your help tomorrow.',
          'will need',
          ['will be needing to', 'will needs', 'will be need'],
          'Need là động từ trạng thái nên dùng will need với danh từ your help. Sau will là nguyên mẫu, không thêm -s. “Will be need” ghép be với động từ nguyên mẫu.',
        ),
        ask(
          '“It’s dark in here.” Bạn quyết định bật đèn ngay. Bạn nói gì?',
          'I’ll turn on the light.',
          ['I’ll turning on the light.', 'I turned on the light tomorrow.', 'I’ll be turn on the light.'],
          'Đây là quyết định ngay lúc nói nên dùng I’ll với turn nguyên mẫu. Tương lai tiếp diễn chỉ tả việc đang dở ở một lúc, không hợp với lời đề nghị giúp.',
        ),
        ask(
          'Where ___ at ten tomorrow morning?',
          'will you be sitting',
          ['you will be sitting', 'will you sitting', 'will be you sitting'],
          'Sau where, will đứng trước you, rồi mới đến be sitting. Đặt cả will be trước you là sai trật tự. Giữ you trước will là câu kể.',
        ),
        ask(
          'Tìm câu SAI.',
          'She will be run at five tomorrow.',
          [
            'She will be running at five tomorrow.',
            'She won’t be running at five tomorrow.',
            'Will she be running at five tomorrow?',
          ],
          'Sau will be phải là running, bỏ -ing thì câu sai. Ba câu còn lại giữ đủ be và running trong câu kể, câu phủ định và câu hỏi.',
        ),
        ask(
          'Câu nào cho biết: bạn đến rồi tôi mới bắt đầu nấu?',
          'When you come, I’ll cook.',
          [
            'When you come, I’ll be cooking.',
            'I’ll be cooking when you come.',
            'I’ll be cooking before you come.',
          ],
          'Will cook đi sau mốc when you come nên hai việc nối tiếp nhau. Will be cooking nghĩa là lúc bạn đến việc nấu đã bắt đầu và chưa xong.',
        ),
        ask(
          'Vì sao câu “Will you be passing the shop later?” nghe nhẹ nhàng?',
          'Vì chỉ hỏi kế hoạch có sẵn của người nghe',
          ['Vì đây là một mệnh lệnh', 'Vì đây là chuyện đã xong', 'Vì đây là lời hứa của người nói'],
          'Will be V-ing hỏi việc đằng nào cũng xảy ra theo lịch của người nghe, nên không tạo áp lực. Nếu đúng là họ đi ngang, bạn mới nhờ tiếp.',
        ),
        ask(
          'Tonight at eight Nam ___ football, and his sister ___ TV.',
          'will be playing / will be watching',
          ['will playing / will watching', 'will be play / will be watch', 'was playing / will be watching'],
          'Hai việc cùng diễn ra lúc tám giờ tối nay nên cả hai dùng will be V-ing. Tám giờ tối nay còn ở phía trước nên không ghép was vào một vế.',
        ),
      ],
      tip: 'Lúc đó sẽ đang làm gì: will be V-ing.',
    },
    {
      id: 'future-perfect',
      title: 'Sẽ đã xong trước lúc đó',
      english: 'Future perfect and future perfect continuous',
      goal: 'Bạn nói được việc sẽ hoàn thành trước một mốc tương lai và việc sẽ kéo dài được bao lâu tính đến mốc đó.',
      cards: [
        {
          title: 'Xong trước một mốc tương lai',
          text: `Tương lai hoàn thành nhìn từ một mốc tương lai <b>ngược lại</b>: đến lúc đó, việc đã xong rồi. Tiếng Việt nói “đến lúc đó thì đã... xong”.
= S + will + have + V3
> I will have finished by six. | Đến sáu giờ tôi sẽ làm xong rồi.
> She will have left before you arrive. | Trước khi bạn đến, cô ấy sẽ đi rồi.
! I will finished by six. | Thiếu have.
! She will has left. | Sau will luôn là have, kể cả với she.`,
          check: ask(
            'By ten o’clock, the shops ___.',
            'will have closed',
            ['will have close', 'will has closed', 'will closed'],
            'By ten o’clock nghĩa là muộn nhất lúc mười giờ việc đóng cửa đã xong, nên dùng will have closed. Sau will luôn là have, và sau have là V3.',
          ),
        },
        {
          title: 'By, by the time và until',
          text: `<b>By</b> + mốc: chậm nhất là lúc đó. <b>By the time</b> + mệnh đề ở hiện tại đơn.
= By the time + S + V hiện tại, S + will have + V3
> By the time you wake up, I’ll have gone. | Lúc bạn thức dậy, tôi sẽ đi rồi.
> By 2050, many things will have changed. | Đến năm 2050, nhiều thứ sẽ đã thay đổi.
Until nói về việc <b>kéo dài đến</b> một mốc:
> I’ll work until six. | Tôi sẽ làm việc đến sáu giờ.
! By the time you will come, ... | Sau by the time dùng you come.`,
          check: ask(
            'By the time the film ___, the children will have fallen asleep.',
            'ends',
            ['will end', 'end', 'ended'],
            'Sau by the time nói về tương lai, động từ ở hiện tại đơn, và the film cần ends. Will end là lỗi lặp will. Ended không khớp với will have fallen ở vế sau.',
          ),
        },
        {
          title: 'Phủ định và câu hỏi',
          text: `Chỉ will thay đổi vị trí hoặc thêm not. Have và V3 giữ nguyên.
= S + won’t + have + V3
= Will + S + have + V3?
> I won’t have finished by noon. | Đến trưa tôi vẫn chưa làm xong.
> Will they have arrived by then? | Đến lúc đó họ đã tới chưa?
> How many will you have read? | Bạn sẽ đọc được bao nhiêu cuốn rồi?
! Will have they arrived? | Chỉ đảo will: Will they have arrived?
! I haven’t will finished. | Dùng won’t have.`,
          check: ask(
            '___ the meal by seven?',
            'Will you have cooked',
            ['Will have you cooked', 'Will you have cook', 'Do you will have cooked'],
            'Chỉ đưa will lên trước you, còn have cooked ở sau. Đảo cả will have là sai trật tự. Cook chưa phải V3, và do không dùng cùng will.',
          ),
        },
        {
          title: 'Kéo dài được bao lâu',
          text: `Khi muốn nói đến mốc đó việc sẽ <b>kéo dài được bao lâu</b>, dùng tương lai hoàn thành tiếp diễn.
= S + will + have been + V-ing + for + khoảng thời gian
> By June, I’ll have been working here for ten years. | Đến tháng Sáu, tôi sẽ làm ở đây được mười năm.
Động từ trạng thái thì dùng V3:
> In May, we’ll have known each other for a year. | Đến tháng Năm, chúng tôi sẽ quen nhau được một năm.
! By June, I’ll have been work here for ten years. | Sau been là working.`,
          check: ask(
            'At nine, we ___ for three hours without a break.',
            'will have been driving',
            ['will have driving', 'will has been driving', 'will have been drive'],
            'Tính đến chín giờ, việc lái xe kéo dài được ba tiếng, nên cần đủ will have been driving. Thiếu been hoặc -ing đều sai, và sau will không dùng has.',
          ),
        },
        {
          title: 'Chọn trong ba dạng tương lai',
          text: `Cùng một mốc, ba dạng kể ba điều khác nhau.
# Dạng | Lúc mười giờ
# will V | việc bắt đầu từ lúc đó
# will be V-ing | việc đang dở
# will have V3 | việc đã xong
> At ten I’ll eat. | Mười giờ tôi sẽ ăn.
> At ten I’ll be eating. | Lúc mười giờ tôi sẽ đang ăn.
> By ten I’ll have eaten. | Đến mười giờ tôi đã ăn xong.`,
          check: ask(
            'Bạn đến lúc tám giờ. Tôi nấu xong lúc bảy rưỡi. Câu nào đúng?',
            'When you arrive, I will have cooked dinner.',
            [
              'When you arrive, I will be cooking dinner.',
              'When you arrive, I am cooking dinner.',
              'When you will arrive, I will cook dinner.',
            ],
            'Nấu xong trước lúc bạn đến nên dùng will have cooked. Will be cooking nghĩa là tám giờ vẫn đang nấu, trái với tình huống. Sau when cũng không dùng will.',
          ),
        },
      ],
      story: {
        title: 'Trước lúc nửa đêm',
        lines: [
          [
            'It is nine now, and the funfair closes at midnight.',
            'Bây giờ là chín giờ, và hội chợ đóng cửa lúc nửa đêm.',
          ],
          [
            'By midnight, we <b>will have sold</b> two thousand tickets.',
            'Đến nửa đêm, chúng tôi sẽ bán được hai nghìn vé.',
          ],
          [
            'The children <b>will have gone</b> home, and the music <b>will have stopped</b>.',
            'Trẻ em sẽ về nhà hết, và nhạc sẽ tắt.',
          ],
          ['Minh <b>will have been working</b> for eight hours.', 'Minh sẽ làm việc được tám tiếng.'],
          [
            'But he <b>won’t have finished</b>, because the floor is always dirty.',
            'Nhưng cậu ấy vẫn chưa xong, vì sàn lúc nào cũng bẩn.',
          ],
          [
            'At one, he <b>will be cleaning</b>, and I <b>will be sleeping</b>!',
            'Lúc một giờ, cậu ấy sẽ đang lau dọn, còn tôi đang ngủ!',
          ],
        ],
        checks: [
          ask(
            'Vì sao câu thứ tư dùng will have been working mà không dùng will work?',
            'Để nhấn việc làm kéo dài liên tục đến nửa đêm',
            [
              'Để nói Minh nghỉ việc lúc nửa đêm',
              'Để nói Minh bắt đầu làm lúc nửa đêm',
              'Vì work là động từ trạng thái',
            ],
            'For eight hours đo khoảng thời gian tính đến mốc nửa đêm, và dạng been working nhấn vào quá trình liên tục. Work là hành động nên dùng tiếp diễn bình thường.',
          ),
          ask(
            'Câu cuối đổi sang will be cleaning vì lý do nào?',
            'Lúc một giờ việc lau dọn đang dở',
            [
              'Lúc một giờ việc lau dọn đã xong',
              'Việc lau dọn xảy ra vào hôm qua',
              'Việc lau dọn xong trước nửa đêm',
            ],
            'At one là một điểm và việc lau đang diễn ra lúc đó, nên dùng will be V-ing. Nếu đã xong trước một giờ, câu sẽ là he will have cleaned.',
          ),
        ],
      },
      practice: [
        ask(
          'I ___ this book by Friday, so you can have it then.',
          'will have read',
          ['will has read', 'will have reading', 'have will read'],
          'By Friday nghĩa là chậm nhất thứ Sáu sẽ đọc xong, nên dùng will have và V3 read. Sau will luôn là have, và will phải đứng trước have.',
        ),
        ask(
          'She ___ home by the time we get there.',
          'will have gone',
          ['will have went', 'will has gone', 'will gone'],
          'Lúc chúng tôi đến thì cô ấy đã về rồi, nên dùng will have và V3 gone. Went là V2. “Will gone” thiếu have.',
        ),
        ask(
          'Câu phủ định của “They will have arrived.” là gì?',
          'They won’t have arrived.',
          ['They will haven’t arrived.', 'They don’t will have arrived.', 'They won’t have arrive.'],
          'Not gắn vào will thành won’t, còn have arrived giữ nguyên. Không viết will haven’t, và don’t không dùng cùng will. Arrive thiếu -d nên không phải V3.',
        ),
        ask(
          'Phần nào sai trong câu: “By next month he will has saved enough money.”?',
          'has',
          ['By', 'saved', 'enough money'],
          'Sau will là động từ nguyên mẫu nên phải dùng have, kể cả với he. By next month báo việc xong trước mốc, vì vậy saved đúng là V3.',
        ),
        ask(
          'Next year my parents ___ married for thirty years.',
          'will have been',
          ['will have being', 'will has been', 'will been'],
          'Tính đến năm sau, tình trạng kết hôn kéo dài được ba mươi năm, nên dùng will have been. Being không đứng sau have. “Will been” thiếu have.',
        ),
        ask(
          'Chọn câu dịch đúng: “Đến sáu giờ tôi sẽ làm xong bài tập rồi.”',
          'I will have finished my homework by six.',
          [
            'I will have finished my homework until six.',
            'I will finished my homework by six.',
            'I will be finished do my homework by six.',
          ],
          '“Đến sáu giờ đã xong” là by six với will have finished. Until dùng cho việc kéo dài đến một mốc, không dùng cho lúc hoàn thành. “Will finished” thiếu have.',
        ),
        ask(
          'Điền từ đúng: “I’ll wait for you ___ nine, and then I’ll go home.”',
          'until',
          ['by', 'by the time', 'since'],
          'Việc đợi kéo dài liên tục đến chín giờ nên dùng until. By chỉ hạn chót để một việc xong. By the time cần một mệnh đề, còn since chỉ điểm bắt đầu.',
        ),
        ask(
          'By December, Lan ___ English for five years.',
          'will have been learning',
          ['will have been learn', 'will be learned', 'will has been learning'],
          'Đến tháng Mười hai, việc học kéo dài được năm năm nên dùng will have been learning. Sau been cần V-ing, và sau will không dùng has.',
        ),
        ask(
          'How many pages ___ by tonight?',
          'will you have written',
          ['will have you written', 'you will have written', 'will you have wrote'],
          'Trong câu hỏi chỉ will đứng trước you, rồi have written theo sau. Wrote là V2, không phải V3. Giữ you trước will là trật tự câu kể.',
        ),
        ask(
          'Bài thi từ hai giờ đến bốn giờ. Câu nào đúng về lúc năm giờ?',
          'By five, I will have finished the exam.',
          [
            'At five, I will be taking the exam.',
            'By five, I will finished the exam.',
            'At five, I will start the exam.',
          ],
          'Bài thi hết lúc bốn giờ nên đến năm giờ đã xong: will have finished. Will be taking chỉ đúng với lúc ba giờ, khi bài thi đang diễn ra.',
        ),
        ask(
          'Tìm câu SAI.',
          'By the time you will read this, I will have left.',
          [
            'By the time you read this, I will have left.',
            'I will have left by then.',
            'Will you have left by then?',
          ],
          'Sau by the time phải là hiện tại đơn read, không dùng will. Vế chính will have left thì đúng. Hai câu với by then đặt will đúng chỗ.',
        ),
        ask(
          'In May, I ___ this car for ten years.',
          'will have had',
          ['will have been having', 'will have have', 'will had'],
          'Have ở đây nghĩa là sở hữu, một trạng thái, nên không dùng been having mà dùng V3 had. “Will had” thiếu have.',
        ),
        ask(
          '“Don’t come at seven. I ___ the house then. Come at nine. I ___ by then.”',
          'will be cleaning / will have finished',
          [
            'will have cleaned / will be finishing',
            'will be clean / will have finish',
            'will cleaning / will finished',
          ],
          'Lúc bảy giờ việc dọn đang dở nên dùng will be cleaning, còn đến chín giờ đã xong nên dùng will have finished. Đổi ngược hai dạng thì lời khuyên thành vô lý.',
        ),
        ask(
          '“The train will have left by six.” Bạn đến ga lúc sáu giờ thì sao?',
          'Bạn bị lỡ tàu',
          ['Bạn thấy tàu đang rời ga', 'Bạn còn phải đợi tàu đến', 'Bạn lên tàu đúng giờ'],
          'Will have left by six nghĩa là chậm nhất sáu giờ tàu đã đi, nên đến lúc đó là quá muộn. Tàu đang rời ga thì phải nói will be leaving at six.',
        ),
      ],
      tip: 'By cộng mốc tương lai: nghĩ ngay đến will have V3.',
    },
  ],
});
