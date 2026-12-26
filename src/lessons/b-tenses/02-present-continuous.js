/* B.II: Hiện tại tiếp diễn */
defineChapter('tenses', {
  id: 'present-continuous-tense',
  title: 'Hiện tại tiếp diễn',
  blurb: 'Việc đang diễn ra và những động từ không thêm -ing.',
  lessons: [
    {
      id: 'present-continuous',
      title: 'Hiện tại tiếp diễn',
      english: 'Present continuous',
      goal: 'Bạn nói, phủ định và hỏi được về việc đang diễn ra lúc này.',
      cards: [
        {
          title: 'Hai mảnh: be và V-ing',
          text: `Tiếng Việt thêm chữ “đang”. Tiếng Anh cần <b>đủ hai mảnh</b>: am, is, are và động từ thêm -ing (V-ing).
= S + am / is / are + V-ing
> I am waiting for the bus. | Tôi đang đợi xe buýt.
> They are taking photos. | Họ đang chụp ảnh.
! She waiting for me. | Thiếu is: She is waiting for me.
! She is wait for me. | Thiếu -ing: She is waiting for me.`,
          check: ask(
            'Look! Nam ___ a big bag.',
            'is carrying',
            ['carrying', 'is carry', 'are carrying'],
            'Look! báo việc đang diễn ra trước mắt, nên cần đủ is và V-ing. Carrying một mình thiếu is, is carry thiếu -ing, còn are không đi với một người như Nam.',
          ),
        },
        {
          title: 'Cách thêm -ing',
          text: `# Đuôi động từ | Cách thêm | Ví dụ
# phần lớn | + ing | wait → waiting
# e câm | bỏ e | ride → riding
# 1 nguyên âm + 1 phụ âm, từ ngắn | gấp đôi phụ âm | run → running
# -ie | ie → y | lie → lying
Giữ nguyên ee: see → seeing. Không gấp đôi w, x, y: play → playing.
Từ hai âm tiết chỉ gấp đôi khi trọng âm ở cuối: begin → beginning, open → opening.`,
          check: ask(
            'Từ nào viết đúng?',
            'sitting',
            ['siting', 'writting', 'openning'],
            'Sit ngắn, có một nguyên âm và một phụ âm cuối nên gấp đôi t. Write chỉ bỏ e thành writing. Open có trọng âm ở đầu nên không gấp đôi: opening.',
          ),
        },
        {
          title: 'Phủ định và câu hỏi',
          text: `Đã có be thì không cần do.
= S + am / is / are + not + V-ing
= (Từ để hỏi) + am / is / are + S + V-ing?
> Tom isn’t working now. | Bây giờ Tom không làm việc.
> What are you doing? | Bạn đang làm gì đấy?
> Are you listening? Yes, I am. | Bạn có đang nghe không? Có.
! He doesn’t working. | Có -ing thì dùng isn’t: He isn’t working.
! What you are doing? | Đưa are lên trước you.`,
          check: ask(
            'Câu nào hỏi đúng: “Cô ấy đang nấu gì?”',
            'What is she cooking?',
            ['What she is cooking?', 'What does she cooking?', 'What is she cook?'],
            'Trong câu hỏi, is đứng trước she, và động từ giữ đuôi -ing. Does không đi với V-ing. “What she is cooking” giữ trật tự câu kể nên chưa thành câu hỏi.',
          ),
        },
        {
          title: 'Dùng khi nào?',
          text: `- Việc xảy ra <b>ngay lúc nói</b>: now, right now, at the moment, Look!, Listen!
> Listen! Someone is singing. | Nghe này! Có ai đang hát.
- Việc <b>tạm thời</b> quanh thời điểm này, không nhất thiết đúng giây này:
> I’m reading a good book this week. | Tuần này tôi đang đọc một cuốn sách hay.
- Tình hình đang <b>thay đổi</b>:
= S + be + getting / becoming + tính từ
> It is getting dark. | Trời đang tối dần.`,
          check: ask(
            'Lan is at lunch with a friend. She says: “I’m learning French this year.” Vì sao dùng V-ing?',
            'Vì việc học diễn ra trong giai đoạn này.',
            [
              'Vì Lan đang ngồi học đúng lúc nói.',
              'Vì đó là sự thật luôn đúng.',
              'Vì learn luôn ở dạng -ing.',
            ],
            'This year chỉ một giai đoạn tạm thời quanh hiện tại. Lan đang ăn trưa nên không học đúng lúc nói, nhưng việc học vẫn đang tiếp diễn trong năm nay.',
          ),
        },
        {
          title: 'Nói gọn và lỗi hay gặp',
          text: `Khi nói, be thường viết tắt: I’m eating, she’s eating, they’re eating. Trả lời ngắn thì không viết tắt ở câu có yes:
! Yes, I’m. | Nói đủ: Yes, I am.
Hai việc cùng chủ ngữ thì không cần lặp lại be:
= S + be + V-ing + and + V-ing
> He is sitting and reading. | Anh ấy đang ngồi đọc.
Chủ ngữ tập thể vẫn chia như thường: Everyone <b>is</b> waiting. People <b>are</b> waiting.`,
          check: ask(
            'Everyone ___ at the funny man.',
            'is laughing',
            ['are laughing', 'laughing', 'is laugh'],
            'Everyone là số ít về ngữ pháp nên đi với is, sau đó là laughing. Are laughing hợp với people hoặc they. Laughing đứng một mình thì thiếu be.',
          ),
        },
      ],
      story: {
        title: 'Cuộc gọi từ cổng công viên',
        lines: [
          ['Anna: Hi, Nam! What <b>are</b> you <b>doing</b>?', 'Anna: Chào Nam! Bạn đang làm gì đấy?'],
          [
            'Nam: I<b>’m waiting</b> for you at the gate. Where are you?',
            'Nam: Mình đang đợi bạn ở cổng. Bạn đâu rồi?',
          ],
          [
            'Anna: Sorry, I<b>’m sitting</b> on the bus. It <b>isn’t moving</b>!',
            'Anna: Xin lỗi, mình đang ngồi trên xe buýt. Xe không nhúc nhích!',
          ],
          ['Nam: Oh no. It<b>’s getting</b> late.', 'Nam: Ôi. Muộn dần rồi.'],
          ['Anna: <b>Is</b> Tom <b>waiting</b>, too?', 'Anna: Tom cũng đang đợi à?'],
          [
            'Nam: No, he isn’t. He<b>’s eating</b> and <b>taking</b> photos.',
            'Nam: Không. Cậu ấy đang ăn và chụp ảnh.',
          ],
        ],
        checks: [
          ask(
            'Vì sao Nam nói “It’s getting late” chứ không chỉ “It’s late”?',
            'Vì muốn nói trời đang muộn dần.',
            ['Vì late là động từ.', 'Vì sau it luôn cần V-ing.', 'Vì đó là thói quen hằng ngày.'],
            'Be getting cộng tính từ tả sự thay đổi đang diễn ra. It’s late chỉ nêu tình trạng đã muộn. Late là tính từ, không phải động từ nên bản thân nó không thêm -ing.',
          ),
          ask(
            'Trong câu cuối, vì sao “taking” không có is ở trước?',
            'Vì is ở trước eating dùng chung cho cả hai động từ.',
            [
              'Vì taking là danh từ.',
              'Vì chụp ảnh không phải việc đang diễn ra.',
              'Vì sau and không bao giờ có be.',
            ],
            'Hai động từ nối bằng and, cùng chủ ngữ he, nên chỉ cần một is. Chụp ảnh vẫn là việc đang diễn ra. Nói đủ thành he is eating and he is taking photos cũng đúng.',
          ),
        ],
      },
      practice: [
        ask(
          'I ___ for my sister at the moment.',
          'am waiting',
          ['waiting', 'is waiting', 'am wait'],
          'At the moment báo việc đang diễn ra, và I đi với am. Waiting đứng một mình thiếu am, còn am wait thiếu -ing. Phải có đủ cả hai mảnh.',
        ),
        ask(
          'Dạng -ing của make là gì?',
          'making',
          ['makeing', 'makking', 'makes'],
          'Make có e câm ở cuối nên bỏ e rồi thêm -ing. Không gấp đôi k, vì chỉ từ ngắn không có e câm như run, sit mới gấp đôi. Makes là dạng của hiện tại đơn.',
        ),
        ask(
          'They ___ TV. They are asleep.',
          'aren’t watching',
          ['don’t watching', 'isn’t watching', 'not watching'],
          'Họ đang ngủ nên không xem TV lúc này. They đi với are, thêm not thành aren’t. Don’t không đi với V-ing, còn not watching thì thiếu be.',
        ),
        ask(
          'Are you cooking? Yes, ___.',
          'I am',
          ['I’m', 'I do', 'I cooking'],
          'Câu hỏi bắt đầu bằng are nên trả lời bằng be, và ở câu trả lời ngắn có yes không viết tắt thành I’m. Do chỉ trả lời cho câu hỏi bắt đầu bằng do.',
        ),
        ask(
          'Phần nào sai trong câu: “My brother playing football now.”',
          'playing',
          ['My brother', 'football', 'now'],
          'Playing thiếu is ở trước, phải là is playing. Tiếng Việt chỉ cần chữ “đang” trước động từ, còn tiếng Anh cần cả is và -ing. Now hợp với việc đang diễn ra.',
        ),
        ask(
          'Dạng -ing nào viết đúng?',
          'lying',
          ['lieing', 'swiming', 'studing'],
          'Lie kết thúc bằng ie nên đổi ie thành y rồi thêm -ing. Swim phải gấp đôi m thành swimming. Study giữ nguyên y thành studying, không bỏ chữ nào.',
        ),
        ask(
          'Be quiet, please! The baby ___.',
          'is sleeping',
          ['sleeping', 'is sleep', 'are sleeping'],
          'Lời nhắc giữ yên lặng cho thấy em bé đang ngủ ngay lúc này, nên cần is và sleeping. The baby là một người nên không dùng are.',
        ),
        ask(
          'Câu nào đúng?',
          'Is Lan cooking dinner?',
          ['Does Lan cooking dinner?', 'Is Lan cook dinner?', 'Is cooking Lan dinner?'],
          'Câu hỏi đưa is lên trước chủ ngữ, còn V-ing đứng sau chủ ngữ. Does chỉ đi với động từ nguyên dạng. Is Lan cook thì thiếu -ing.',
        ),
        ask(
          'Đổi sang câu phủ định: “He is listening to me.”',
          'He isn’t listening to me.',
          ['He doesn’t listening to me.', 'He not is listening to me.', 'He isn’t listen to me.'],
          'Câu có be nên chỉ cần thêm not sau is: isn’t. Doesn’t không đi với V-ing. Đuôi -ing vẫn giữ nguyên trong câu phủ định.',
        ),
        ask(
          'The weather ___ colder. Take your coat.',
          'is getting',
          ['is get', 'getting', 'are getting'],
          'Thời tiết đang lạnh dần, một sự thay đổi đang diễn ra, nên dùng is getting. The weather không đếm được nên đi với is, không đi với are.',
        ),
        ask(
          'Where ___?',
          'are the children going',
          ['the children are going', 'do the children going', 'are going the children'],
          'Sau where là are, rồi chủ ngữ the children, cuối cùng là V-ing. Đặt are sau chủ ngữ là câu kể. Do không đi với going, và V-ing không đứng trước chủ ngữ.',
        ),
        ask(
          'Câu nào dịch đúng: “Tháng này tôi đang ở nhờ nhà dì.”',
          'I’m staying with my aunt this month.',
          [
            'I staying with my aunt this month.',
            'I’m stay with my aunt this month.',
            'I’m am staying with my aunt this month.',
          ],
          'This month chỉ việc tạm thời nên dùng hiện tại tiếp diễn với đủ am và staying. I’m đã là I am, thêm am lần nữa là thừa.',
        ),
        ask(
          'Two men ___ near the gate and ___ about the show.',
          'are standing / talking',
          ['are standing / talk', 'is standing / talking', 'standing / are talking'],
          'Two men là số nhiều nên dùng are. Hai động từ nối bằng and dùng chung are, và cả hai đều cần đuôi -ing. Talk mất -ing thì hai phần không cân nhau.',
        ),
        ask(
          'Tom gọi: “What are you doing?” Câu nào trả lời đúng ý?',
          'I’m making a cake.',
          ['I’m a student.', 'I make cakes every Sunday.', 'Yes, I am.'],
          'Tom hỏi việc bạn làm ngay lúc này, nên câu trả lời dùng be và V-ing. Câu có every Sunday kể thói quen. Câu hỏi có what thì không trả lời bằng yes.',
        ),
      ],
      tip: 'Đang làm thì cần đủ đôi: be và V-ing.',
    },
    {
      id: 'simple-or-continuous',
      title: 'Thường làm hay đang làm?',
      english: 'Present simple or continuous',
      goal: 'Bạn chọn đúng giữa hiện tại đơn và hiện tại tiếp diễn.',
      cards: [
        {
          title: 'Hai góc nhìn',
          text: `Cùng một động từ, hai câu chuyện khác nhau.
# Hiện tại đơn | Hiện tại tiếp diễn
# thường làm | đang làm
# lâu dài | tạm thời
# I work. | I am working.
= V / V-s ↔ am / is / are + V-ing
> I drink tea every morning. | Sáng nào tôi cũng uống trà.
> I’m drinking tea now. | Bây giờ tôi đang uống trà.`,
          check: ask(
            'Mai ___ tea every morning.',
            'drinks',
            ['is drinking', 'drink', 'drinking'],
            'Every morning báo thói quen nên dùng hiện tại đơn, và Mai là một người nên thêm -s. Is drinking tả việc đang diễn ra, không hợp với một việc lặp lại mỗi sáng.',
          ),
        },
        {
          title: 'Nhìn từ chỉ thời gian',
          text: `Manh mối thường nằm trong câu.
# Hiện tại đơn | Hiện tại tiếp diễn
# always, often, never | now, right now
# every day, on Mondays | at the moment
# once a week | Look! Listen!
= every day → V-(s) | now → be + V-ing
> He usually takes the bus. | Anh ấy thường đi xe buýt.
> Look! He is running to the bus. | Nhìn kìa! Anh ấy đang chạy ra xe buýt.`,
          check: ask(
            'Nam can’t talk now. He ___ his homework.',
            'is doing',
            ['does', 'do', 'doing'],
            'Now và việc Nam không nói chuyện được cho thấy Nam đang bận ngay lúc này, nên cần is doing. Does nói về thói quen, không giải thích được vì sao bây giờ Nam bận.',
          ),
        },
        {
          title: 'Lâu dài hay tạm thời?',
          text: `Công việc, chỗ ở ổn định dùng hiện tại đơn. Chỉ trong một thời gian ngắn thì dùng tiếp diễn.
= usually + V-(s), but this week + be + V-ing
> She lives in Hue. | Cô ấy sống ở Huế. (ổn định)
> She is living with a friend this month. | Tháng này cô ấy ở tạm với bạn.
> I usually drive, but today I’m walking. | Tôi thường lái xe, nhưng hôm nay tôi đi bộ.`,
          check: ask(
            'Tom usually works in the office, but this week he ___ at home.',
            'is working',
            ['works', 'work', 'working'],
            'But this week báo một thay đổi tạm thời, khác với usually, nên dùng is working. Works sẽ khiến việc làm ở nhà nghe như thói quen, không khớp với phần đầu câu.',
          ),
        },
        {
          title: 'Hai kiểu câu hỏi',
          text: `= Do / Does + S + V? (thường làm)
= Am / Is / Are + S + V-ing? (đang làm)
> What do you do? | Bạn làm nghề gì?
> What are you doing? | Bạn đang làm gì đấy?
Hai câu trông giống nhau, nhưng câu đầu hỏi <b>nghề nghiệp</b>.
! What do you doing? | Do đi với V, are đi với V-ing. Không trộn hai mẫu.
! I am go to work every day. | Chọn một: I go to work every day.`,
          check: ask(
            'Người mới quen hỏi: “What do you do?” Bạn trả lời thế nào?',
            'I’m a nurse.',
            ['I’m talking to you.', 'I’m waiting for a friend.', 'Yes, I do.'],
            '“What do you do?” hỏi nghề nghiệp nên câu trả lời nêu nghề. Các câu có V-ing chỉ hợp với “What are you doing?”. Câu hỏi có what thì không trả lời bằng yes.',
          ),
        },
        {
          title: 'Always + V-ing và vài điểm nữa',
          text: `Bình thường always đi với hiện tại đơn. Nhưng để <b>phàn nàn</b> về việc cứ lặp đi lặp lại, ta dùng:
= S + be + always + V-ing
> He is always losing his keys! | Anh ta cứ làm mất chìa khóa suốt!
> He always locks the door. | Anh ấy luôn khóa cửa. (chỉ là thói quen)
Kể chuyện phim, sách thì dùng hiện tại đơn:
> In the film, a boy finds a map. | Trong phim, một cậu bé tìm thấy tấm bản đồ.`,
          check: ask(
            'Câu “You are always using my phone!” nói lên điều gì?',
            'Người nói khó chịu vì việc này cứ lặp lại.',
            ['Người nói đang khen.', 'Người nói cho phép dùng điện thoại.', 'Việc này chỉ xảy ra một lần.'],
            'Be always cộng V-ing là mẫu phàn nàn về việc lặp lại quá nhiều. Muốn nêu thói quen một cách trung tính, người ta dùng hiện tại đơn: You always use my phone.',
          ),
        },
      ],
      story: {
        title: 'Hôm nay khác mọi ngày',
        lines: [
          [
            'Minh: Hi, Anna! You usually <b>drive</b> to work.',
            'Minh: Chào Anna! Bạn thường lái xe đi làm mà.',
          ],
          ['Anna: Yes, but this week I<b>’m taking</b> the bus.', 'Anna: Ừ, nhưng tuần này mình đi xe buýt.'],
          [
            'Anna: My husband <b>is using</b> the car. He<b>’s painting</b> a house far from here.',
            'Anna: Chồng mình đang dùng xe. Anh ấy đang sơn một ngôi nhà ở xa.',
          ],
          ['Minh: What <b>does</b> he <b>do</b>? Is he a painter?', 'Minh: Anh ấy làm nghề gì? Thợ sơn à?'],
          [
            'Anna: No, he <b>teaches</b> music! He<b>’s helping</b> his brother this week.',
            'Anna: Không, anh ấy dạy nhạc! Tuần này anh ấy đang giúp em trai.',
          ],
          ['Minh: Look, the bus <b>is coming</b>!', 'Minh: Kìa, xe buýt đang đến!'],
        ],
        checks: [
          ask(
            'Vì sao Anna nói “he teaches music” dù tuần này chồng cô ấy đi sơn nhà?',
            'Vì dạy nhạc là nghề ổn định, sơn nhà chỉ tạm thời.',
            [
              'Vì dạy nhạc đang diễn ra đúng lúc nói.',
              'Vì teach không thêm -ing được.',
              'Vì câu hỏi của Minh có is.',
            ],
            'Nghề nghiệp là chuyện lâu dài nên dùng hiện tại đơn. Việc sơn nhà chỉ trong tuần này nên dùng tiếp diễn. Teach vẫn có dạng teaching khi tả việc đang làm.',
          ),
          ask(
            'Nếu bỏ “this week” và thay bằng “every day”, câu “I’m taking the bus” phải đổi thế nào?',
            'I take the bus every day.',
            ['I’m take the bus every day.', 'I taking the bus every day.', 'I takes the bus every day.'],
            'Every day biến việc tạm thời thành thói quen, nên dùng hiện tại đơn. Với I, động từ giữ nguyên và không có am. Takes chỉ dùng cho he, she, it.',
          ),
        ],
      },
      practice: [
        ask(
          'My father ___ to work every day.',
          'walks',
          ['is walking', 'walk', 'walking'],
          'Every day báo thói quen nên dùng hiện tại đơn. My father là một người, vì vậy walk thêm -s. Is walking tả việc đang diễn ra lúc này.',
        ),
        ask(
          'Listen! Someone ___ the piano.',
          'is playing',
          ['plays', 'play', 'playing'],
          'Listen! gọi người nghe chú ý âm thanh đang vang lên, nên cần is playing. Plays chỉ nói về thói quen. Someone là số ít nên đi với is.',
        ),
        ask(
          'The shop ___ at nine every morning.',
          'opens',
          ['is opening', 'open', 'opening'],
          'Giờ mở cửa cố định, lặp lại mỗi sáng, nên dùng hiện tại đơn. The shop tương đương it nên động từ thêm -s. Dạng tiếp diễn không hợp với every morning.',
        ),
        ask(
          'We usually eat at home, but today we ___ in a restaurant. The food is on the table now.',
          'are eating',
          ['eat', 'is eating', 'eating'],
          'But today cho thấy hôm nay khác thường lệ, và đồ ăn đang ở trên bàn, nên dùng tiếp diễn. We đi với are. Eat chỉ hợp với phần có usually.',
        ),
        ask(
          'Câu nào đúng?',
          'I usually get up at six.',
          ['I’m usually get up at six.', 'I usually getting up at six.', 'I am get up at six usually.'],
          'Usually báo thói quen nên chỉ cần động từ thường get up. Am không đi cùng động từ nguyên dạng, còn getting thì thiếu am và cũng không hợp nghĩa.',
        ),
        ask(
          'Phần nào sai trong câu: “She is working here every day.”',
          'is working',
          ['She', 'here', 'every day'],
          'Every day cho biết việc lặp lại, là thói quen, nên phải là works: She works here every day. Dạng is working hợp với now, this week hơn.',
        ),
        ask(
          '___ Tom ___ TV now? I can hear it.',
          'Is / watching',
          ['Does / watch', 'Does / watching', 'Is / watch'],
          'Now cho biết câu hỏi về việc lúc này, nên dùng is và V-ing. Does và watch hỏi về thói quen. Hai cặp còn lại trộn lẫn hai mẫu câu.',
        ),
        ask(
          'How often ___ to the cinema?',
          'do you go',
          ['are you go', 'do you going', 'you go'],
          'How often hỏi mức thường xuyên, tức là thói quen, nên dùng do và động từ nguyên dạng. “You go” thiếu trợ động từ, còn do không đi với going.',
        ),
        ask(
          'Sorry, I can’t come to the phone. I ___ a shower.',
          'am taking',
          ['take', 'takes', 'taking'],
          'Không nghe điện thoại được vì đang bận tắm ngay lúc này, nên dùng am taking. Take chỉ nói về thói quen, ví dụ I take a shower every night.',
        ),
        ask(
          'Lan lives in Hue, but she ___ with her aunt in Hanoi this month.',
          'is staying',
          ['stays', 'stay', 'staying'],
          'Nhà ổn định ở Huế, còn this month chỉ là tạm thời, nên dùng tiếp diễn cho phần sau. Stays khiến việc ở Hà Nội nghe như chuyện thường xuyên.',
        ),
        ask(
          'Bạn bực vì em trai cứ lấy đồ của mình. Câu nào thể hiện rõ sự bực đó?',
          'He’s always taking my things!',
          ['He sometimes takes my things.', 'He is taking always my things!', 'He never takes my things.'],
          'Be always cộng V-ing diễn tả sự phàn nàn, và always đứng giữa is và V-ing. Đặt always sau taking là sai trật tự. Hai câu còn lại không có ý bực mình.',
        ),
        ask(
          'Câu nào dịch đúng: “Bạn làm nghề gì?”',
          'What do you do?',
          ['What are you doing?', 'What do you doing?', 'What you do?'],
          'Hỏi nghề nghiệp dùng hiện tại đơn, có cả trợ động từ do và động từ chính do. What are you doing hỏi việc đang làm. What you do thì thiếu trợ động từ.',
        ),
        ask(
          'Water ___ at zero degrees. Look, this water ___ now!',
          'freezes / is freezing',
          ['is freezing / freezes', 'freezes / freezes', 'freeze / is freezing'],
          'Phần đầu là sự thật chung nên dùng hiện tại đơn với -s. Phần sau có look và now nên dùng tiếp diễn. Đảo hai dạng là nhầm giữa quy luật và cảnh trước mắt.',
        ),
        ask(
          'Câu nào nói về việc tạm thời?',
          'He is driving a taxi this summer.',
          ['He drives a taxi.', 'He drives a taxi every night.', 'He always drives carefully.'],
          'This summer và dạng is driving cho thấy việc này chỉ kéo dài một mùa hè. He drives a taxi nêu nghề ổn định, hai câu còn lại nói về việc lặp lại.',
        ),
      ],
      tip: 'Every day thì hiện tại đơn, now và this week thì tiếp diễn.',
    },
    {
      id: 'state-verbs',
      title: 'Động từ chỉ trạng thái',
      english: 'State verbs',
      goal: 'Bạn biết động từ nào không dùng dạng -ing và khi nào chúng đổi nghĩa.',
      cards: [
        {
          title: 'Hành động và trạng thái',
          text: `Run, eat, write là <b>hành động</b>, có bắt đầu và kết thúc. Know, like, need là <b>trạng thái</b>: điều ta biết, thích, cần, không phải việc ta làm.
= Động từ trạng thái + hiện tại đơn (kể cả với now)
> I need some help now. | Bây giờ tôi cần giúp.
> She knows my name. | Cô ấy biết tên tôi.
! I am knowing the answer. | Know không thêm -ing: I know the answer.`,
          check: ask(
            'Sorry, I ___ this question. Can you help me?',
            'don’t understand',
            ['am not understanding', 'not understand', 'doesn’t understand'],
            'Understand là trạng thái trong đầu nên dùng hiện tại đơn dù nói về lúc này. Với I, phủ định là don’t. Not understand thiếu trợ động từ, doesn’t dành cho he, she, it.',
          ),
        },
        {
          title: 'Các nhóm thường gặp',
          text: `# Nhóm | Động từ
# suy nghĩ | know, believe, understand, remember, forget, mean
# cảm xúc | like, love, hate, want, need, prefer
# sở hữu | have, own, belong to
# khác | cost, seem, contain, weigh
= It belongs to me. (không nói: is belonging)
> This bag costs ten dollars. | Cái túi này giá mười đô.
> What does this word mean? | Từ này nghĩa là gì?`,
          check: ask(
            'This bike ___ to my cousin.',
            'belongs',
            ['is belonging', 'belong', 'is belong'],
            'Belong chỉ sự sở hữu, là trạng thái, nên dùng hiện tại đơn. This bike tương đương it nên động từ thêm -s. Is belong ghép be với động từ nguyên dạng, không đúng.',
          ),
        },
        {
          title: 'Have, think: hai nghĩa',
          text: `Một số động từ vừa là trạng thái, vừa là hành động, tùy nghĩa.
# Động từ | Trạng thái | Hành động
# have | có: I have a car. | ăn, tắm: I’m having lunch.
# think | cho là: I think he’s nice. | suy nghĩ: I’m thinking.
= think (that) + ý kiến | be thinking about + việc đang nghĩ
! I’m having a car. | Nghĩa “có”: I have a car.
> She is having a shower. | Cô ấy đang tắm.`,
          check: ask(
            'Don’t call Tom now. He ___ dinner.',
            'is having',
            ['has', 'have', 'having'],
            'Have dinner nghĩa là ăn tối, một hành động, và now cho biết việc đang diễn ra, nên dùng is having. Has dinner chỉ hợp với thói quen, như He has dinner at seven.',
          ),
        },
        {
          title: 'Giác quan: see, taste, smell, look',
          text: `Khi tả đặc điểm, chúng là trạng thái. Khi người ta chủ động làm, chúng là hành động.
> The soup tastes good. | Món canh ngon.
> The cook is tasting the soup. | Đầu bếp đang nếm canh.
> You look tired. | Bạn trông mệt.
> What are you looking at? | Bạn đang nhìn gì thế?
= can + see / hear (đang thấy, đang nghe)
> I can see the big wheel. | Tôi thấy vòng quay lớn.
! I am seeing a bird. | Nói I can see a bird.`,
          check: ask(
            'Mmm! This bread ___ great.',
            'smells',
            ['is smelling', 'smell', 'is smell'],
            'Smell ở đây tả mùi của bánh mì, là đặc điểm, nên dùng hiện tại đơn. This bread là it nên có -s. Is smelling chỉ dùng khi ai đó đang đưa mũi ngửi thứ gì.',
          ),
        },
        {
          title: 'Be being và các ngoại lệ',
          text: `<b>Be</b> thường là trạng thái. Nhưng <b>am / is / are being + tính từ</b> nghĩa là đang cư xử như vậy, chỉ lúc này:
= He is rude. (tính cách) ↔ He is being rude. (lúc này)
> You are being very kind today. | Hôm nay bạn tử tế thật.
Chỉ dùng cho cách cư xử, không dùng cho cảm giác: I am tired, không phải I am being tired.
<b>Feel</b> dùng cả hai dạng, nghĩa như nhau: I feel sick = I’m feeling sick.
Bạn có thể nghe “I’m loving it” khi nói thân mật, nhưng trong bài viết hãy dùng I love it.`,
          check: ask(
            'Lan is usually quiet, but tonight she ___ very noisy.',
            'is being',
            ['is be', 'being', 'be'],
            'But tonight cho thấy cách cư xử khác thường lệ, chỉ trong lúc này, nên dùng is being. Being đứng một mình thiếu is, còn is be ghép hai dạng của cùng một động từ.',
          ),
        },
      ],
      story: {
        title: 'Nếm thử kẹo mới',
        lines: [
          ['Lan <b>is tasting</b> some new candy at the park.', 'Lan đang nếm thử loại kẹo mới ở công viên.'],
          ['Minh: How does it <b>taste</b>?', 'Minh: Vị nó thế nào?'],
          [
            'Lan: It <b>tastes</b> strange. I <b>think</b> it <b>needs</b> more sugar.',
            'Lan: Vị lạ lắm. Mình nghĩ nó cần thêm đường.',
          ],
          ['Minh: Why are you so quiet now?', 'Minh: Sao giờ bạn im lặng thế?'],
          [
            'Lan: I<b>’m thinking</b> about the name. I <b>want</b> a funny one.',
            'Lan: Mình đang nghĩ về cái tên. Mình muốn một cái tên vui.',
          ],
          ['Minh: “Strange Candy”! I <b>love</b> that name.', 'Minh: “Kẹo Lạ”! Mình mê cái tên đó.'],
        ],
        checks: [
          ask(
            'Vì sao có “Lan is tasting” nhưng lại có “It tastes strange”?',
            'Vì câu đầu là hành động nếm, câu sau tả vị của kẹo.',
            [
              'Vì Lan là người nên luôn dùng -ing.',
              'Vì strange là trạng từ.',
              'Vì câu sau nói về thói quen.',
            ],
            'Taste có hai nghĩa. Nếm là việc Lan chủ động làm nên dùng tiếp diễn được. Có vị thế nào là đặc điểm của viên kẹo, thuộc nhóm trạng thái, nên dùng hiện tại đơn.',
          ),
          ask(
            'Trong bài, “I’m thinking about the name” khác “I think it needs more sugar” ở điểm nào?',
            'Câu đầu là đang suy nghĩ, câu sau là nêu ý kiến.',
            [
              'Câu đầu nêu ý kiến, câu sau đang suy nghĩ.',
              'Hai câu cùng nghĩa.',
              'Câu đầu là thói quen, câu sau là việc tạm thời.',
            ],
            'Think về một việc là hành động đang diễn ra trong đầu nên có be và V-ing, thường đi với about. Think với nghĩa “cho rằng” là trạng thái nên dùng hiện tại đơn.',
          ),
        ],
      },
      practice: [
        ask(
          'She ___ a new phone now. Her old phone is broken.',
          'needs',
          ['is needing', 'need', 'needing'],
          'Need chỉ nhu cầu, là trạng thái, nên không dùng -ing dù câu có now. She là ngôi ba số ít nên động từ thêm -s.',
        ),
        ask(
          'I ___ you. You are a good friend.',
          'believe',
          ['am believing', 'believes', 'am believe'],
          'Believe (tin) là trạng thái trong suy nghĩ nên dùng hiện tại đơn. Với I, động từ không thêm -s. Am không đứng trước động từ nguyên dạng.',
        ),
        ask(
          'Động từ nào thường KHÔNG dùng dạng tiếp diễn?',
          'know',
          ['run', 'write', 'eat'],
          'Know nghĩa là biết, một trạng thái, không phải việc đang làm. Run, write và eat là hành động có bắt đầu và kết thúc nên dùng tiếp diễn bình thường.',
        ),
        ask(
          'Phần nào sai trong câu: “I am wanting a glass of water now.”',
          'am wanting',
          ['a glass', 'of water', 'now'],
          'Want là động từ trạng thái nên phải nói I want a glass of water now. Từ now không bắt buộc phải có dạng tiếp diễn, điều quan trọng là loại động từ.',
        ),
        ask(
          'What ___?',
          'does this word mean',
          ['is this word meaning', 'does this word means', 'this word means'],
          'Mean (có nghĩa là) là trạng thái nên dùng hiện tại đơn với does. Sau does, động từ về nguyên dạng, không có -s. Thiếu does thì chưa thành câu hỏi.',
        ),
        ask(
          'We ___ two cats and a dog.',
          'have',
          ['are having', 'has', 'are have'],
          'Have ở đây nghĩa là “có”, chỉ sở hữu, nên không dùng tiếp diễn. Are having chỉ hợp với nghĩa hành động như are having lunch. Has không đi với we.',
        ),
        ask(
          'The children are in the kitchen. They ___ breakfast right now.',
          'are having',
          ['have', 'has', 'having'],
          'Have breakfast là ăn sáng, một hành động, và right now báo việc đang diễn ra, nên dùng are having. Have chỉ hợp khi nói thói quen, như They have breakfast at seven.',
        ),
        ask(
          'Be quiet. I ___ about the answer.',
          'am thinking',
          ['think', 'thinking', 'am think'],
          'Người nói đang bận suy nghĩ ngay lúc này, nên think ở đây là hành động và dùng tiếp diễn. Think với nghĩa “cho rằng” mới ở hiện tại đơn: I think it’s right.',
        ),
        ask(
          '___ this film is too long.',
          'I think',
          ['I’m thinking', 'I thinking', 'I am think'],
          'Câu nêu ý kiến “tôi cho rằng” nên think là trạng thái, dùng hiện tại đơn. Dạng tiếp diễn chỉ dùng khi đang suy nghĩ về việc gì, thường đi với about.',
        ),
        ask(
          'Câu nào đúng?',
          'This jacket costs fifty dollars.',
          [
            'This jacket is costing fifty dollars.',
            'This jacket costing fifty dollars.',
            'This jacket is cost fifty dollars.',
          ],
          'Cost (có giá) là trạng thái nên ở hiện tại đơn, và this jacket cần đuôi -s. Is không đứng trước động từ nguyên dạng cost. Khi hỏi giá: How much does it cost?',
        ),
        ask(
          'The cook ___ the soup at the moment. She wants to check the salt.',
          'is tasting',
          ['tastes', 'taste', 'tasting'],
          'At the moment và việc kiểm tra độ mặn cho thấy đầu bếp đang nếm, một hành động có chủ ý, nên dùng is tasting. Tastes hợp khi tả vị: The soup tastes good.',
        ),
        ask(
          'Câu nào dịch đúng: “Bây giờ tôi hiểu rồi.”',
          'I understand now.',
          ['I am understanding now.', 'I understanding now.', 'I am understand now.'],
          'Understand là trạng thái nên dùng hiện tại đơn, kể cả khi có now. Tiếng Việt cũng không nói “tôi đang hiểu”, đó là gợi ý tốt để nhận ra nhóm này.',
        ),
        ask(
          'Tom is usually polite, but he ___ rude today.',
          'is being',
          ['is be', 'being', 'does be'],
          'Usually và but today cho thấy cách cư xử chỉ khác trong hôm nay, nên dùng is being cộng tính từ. Being phải có is ở trước mới làm động từ chính được.',
        ),
        ask(
          'Vì sao nói “You look tired” chứ không nói “You are look tired”?',
          'Vì look đã là động từ chính, không thêm are ở trước.',
          ['Vì tired là động từ.', 'Vì you không đi với are.', 'Vì look chỉ dùng cho số nhiều.'],
          'Look (trông) là động từ nối, tự nó đã là động từ của câu. Are chỉ kết hợp với V-ing, tính từ hoặc danh từ, không đứng trước động từ nguyên dạng.',
        ),
      ],
      tip: 'Biết, thích, cần, có: không “đang”, nên không -ing.',
    },
  ],
});
