/* B.X: Tương lai tiếp diễn */
defineChapter('tenses', {
  id: 'future-continuous-tense',
  title: 'Tương lai tiếp diễn',
  blurb: 'Việc sẽ đang diễn ra tại một lúc sau này.',
  lessons: [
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
      id: 'future-simple-or-continuous',
      title: 'Will V hay will be V-ing?',
      english: 'Future simple or continuous',
      goal: 'Bạn nhận ra dấu hiệu của tương lai tiếp diễn và chọn đúng giữa will V và will be V-ing.',
      cards: [
        {
          title: 'Dấu hiệu: giờ cụ thể ở tương lai',
          text: `Tương lai tiếp diễn cần một <b>thời điểm rõ</b> để ta nhìn vào và thấy việc đang dở.
= at + giờ + thời gian tương lai → will be V-ing
# Dấu hiệu | Ví dụ
# at 8 p.m. tomorrow | lúc 8 giờ tối mai
# this time next week | giờ này tuần sau
# when + hiện tại đơn | khi một việc khác xảy ra
> At 8 p.m. tomorrow, I’ll be watching a film. | 8 giờ tối mai tôi sẽ đang xem phim.`,
          check: ask(
            'Cụm nào là dấu hiệu rõ của tương lai tiếp diễn?',
            'this time next week',
            ['last week', 'every week', 'since last week'],
            'This time next week chỉ một thời điểm tương lai để nhìn vào việc đang diễn ra. Last week là quá khứ, every week là thói quen, since last week đi với hiện tại hoàn thành.',
          ),
        },
        {
          title: 'Quyết định thì dùng will V',
          text: `Quyết định ngay lúc nói, lời hứa, đề nghị giúp đều là việc trọn vẹn, không phải việc đang dở.
= Quyết định, hứa, giúp → will + V
= Đang dở lúc đó → will + be + V-ing
> Wait! I’ll help you. | Đợi đã! Để tôi giúp.
> Don’t call at ten. I’ll be sleeping. | Đừng gọi lúc mười giờ. Tôi sẽ đang ngủ.
! Wait! I’ll be helping you. | Đề nghị giúp ngay thì dùng I’ll help.`,
          check: ask(
            '“This box is heavy.” “Wait! I ___ you.”',
            'will help',
            ['will be helping', 'will helping', 'help will'],
            'Người nói vừa quyết định giúp ngay lúc đó nên dùng will help. Will be helping tả việc đang dở ở một lúc sau này. “Will helping” thiếu be.',
          ),
        },
        {
          title: 'When + một việc khác',
          text: `Việc ngắn sau when dùng <b>hiện tại đơn</b>. Vế chính cho biết việc kia bắt đầu trước hay sau.
= S + will be V-ing + when + S + V hiện tại
> I’ll be waiting when your train arrives. | Khi tàu của bạn đến, tôi sẽ đang đợi sẵn.
> I’ll call you when I arrive. | Khi đến nơi tôi sẽ gọi. (đến rồi mới gọi)
! I’ll call you when I will arrive. | Bỏ will sau when.`,
          check: ask(
            'Bạn muốn nói mình đã đứng đợi từ trước lúc máy bay hạ cánh. Câu nào đúng?',
            'I’ll be waiting for you when your plane lands.',
            [
              'I’ll wait for you when your plane will land.',
              'I’ll waiting for you when your plane lands.',
              'I’ll be wait for you when your plane lands.',
            ],
            'Việc đợi đang diễn ra lúc máy bay hạ cánh nên cần will be waiting. Sau when dùng lands, không có will. Thiếu be hoặc thiếu -ing đều sai cấu trúc.',
          ),
        },
        {
          title: 'Kéo dài suốt một khoảng',
          text: `<b>All day tomorrow, all evening, during the next two weeks</b> nhấn vào việc kéo dài suốt khoảng đó.
= S + will be + V-ing + all day tomorrow
> He’ll be working all day tomorrow. | Mai anh ấy sẽ làm việc cả ngày.
> They’ll be building the bridge all year. | Họ sẽ xây cầu suốt cả năm.
Sự thật và dự đoán chung thì vẫn dùng will V:
> She will be ten in May. | Tháng Năm cô bé sẽ tròn mười tuổi.`,
          check: ask(
            'Don’t visit Nam tomorrow afternoon. He ___ for his exam all afternoon.',
            'will be studying',
            ['will be study', 'will studying', 'is be studying'],
            'All afternoon cho thấy việc học kéo dài suốt buổi, nên không tiện đến chơi: will be studying. Sau will là be, sau be là V-ing, thiếu mảnh nào cũng sai.',
          ),
        },
        {
          title: 'Soát lỗi ba mảnh',
          text: `Will be V-ing có đúng ba mảnh. Hãy đếm lại khi viết xong.
= will + be + V-ing
! I will being studying. | Sau will là be.
! I’ll be wait for you. | Thiếu -ing: be waiting.
! What will she doing? | Thiếu be: What will she be doing?
! He will be not using it. | Not đi với will: won’t be using.
! The children will be played outside. | Tự chơi thì là be playing.`,
          check: ask(
            'Câu hỏi nào đúng?',
            'What will you be doing at nine?',
            [
              'What will you doing at nine?',
              'What you will be doing at nine?',
              'What will be you doing at nine?',
            ],
            'Chỉ will đứng trước you, còn be doing nằm sau you. Câu “What will you doing” thiếu be, câu có “you will” chưa đảo, còn “will be you” đảo thừa be.',
          ),
        },
      ],
      story: {
        title: 'Kế hoạch tối mai',
        lines: [
          [
            'Lan: “Come to the funfair tomorrow! I <b>will be selling</b> tickets at seven.”',
            'Lan: “Mai đến hội chợ nhé! Bảy giờ mình sẽ đang bán vé.”',
          ],
          ['Tom: “Great. I <b>will come</b> with my brother.”', 'Tom: “Hay quá. Mình sẽ đến cùng em trai.”'],
          ['Lan: “<b>Will</b> you <b>be driving</b>?”', 'Lan: “Bạn có đi ô tô không?”'],
          [
            'Tom: “No, my father <b>will be using</b> the car all evening.”',
            'Tom: “Không, bố mình dùng xe cả tối.”',
          ],
          ['Lan: “Then I <b>will ask</b> Minh to pick you up.”', 'Lan: “Vậy để mình nhờ Minh đón bạn.”'],
          [
            'Tom: “Thanks! We <b>will be waiting</b> at the door when he comes.”',
            'Tom: “Cảm ơn! Khi cậu ấy đến, bọn mình sẽ đợi sẵn ở cửa.”',
          ],
        ],
        checks: [
          ask(
            'Vì sao Lan nói “I will ask Minh”, không nói “I will be asking Minh”?',
            'Vì Lan vừa quyết định ngay lúc nói',
            [
              'Vì việc nhờ sẽ kéo dài cả tối',
              'Vì ask là động từ trạng thái',
              'Vì Lan đã hẹn Minh từ tuần trước',
            ],
            'Nghe Tom nói không có xe, Lan mới nghĩ ra cách, nên dùng will V cho quyết định tức thời. Ask là hành động và việc nhờ chỉ diễn ra nhanh, không kéo dài.',
          ),
          ask(
            'Câu cuối “We will be waiting when he comes” cho biết điều gì?',
            'Họ ra đợi trước khi Minh đến',
            ['Minh đến rồi họ mới ra đợi', 'Họ sẽ không gặp Minh', 'Minh sẽ đợi họ'],
            'Will be waiting nghĩa là lúc Minh đến, việc đợi đang diễn ra, nên họ phải ra trước. Nếu họ ra sau khi Minh đến thì không dùng dạng tiếp diễn.',
          ),
        ],
      },
      practice: [
        ask(
          'At 8 p.m. tomorrow, I ___ my favorite show.',
          'will be watching',
          ['will watching', 'will be watch', 'was watching'],
          'At 8 p.m. tomorrow là một giờ cụ thể trong tương lai và việc xem đang dở lúc đó, nên dùng will be watching. Was watching là quá khứ.',
        ),
        ask(
          '“It’s cold in here.” “OK, I ___ the window.”',
          'will close',
          ['will be closing', 'will closing', 'closed will'],
          'Người nói quyết định ngay khi nghe lời than, nên dùng will close. Will be closing tả việc đang dở ở một lúc sau này, không phải lời đáp cho tình huống này.',
        ),
        ask(
          'This time next week, we ___ on the beach in Phu Quoc.',
          'will be relaxing',
          ['will be relax', 'will relaxing', 'are relaxed'],
          'This time next week chỉ một thời điểm tương lai mà ta hình dung việc đang diễn ra, nên dùng will be relaxing. Cần đủ ba mảnh will, be và V-ing.',
        ),
        ask(
          'I promise I ___ your secret to anyone.',
          'won’t tell',
          ['won’t be telling to', 'won’t telling', 'don’t will tell'],
          'Lời hứa đi với will V, dạng phủ định là won’t tell. Sau won’t là động từ nguyên mẫu nên “won’t telling” sai, và do không dùng cùng will.',
        ),
        ask(
          'Phần nào sai trong câu: “This time next year, I will being studying in Australia.”?',
          'being',
          ['This time next year', 'will', 'studying'],
          'Sau will phải là nguyên mẫu be, tạo thành will be studying. Being là V-ing của be nên không đứng ở đây. Dấu hiệu thời gian hoàn toàn phù hợp.',
        ),
        ask(
          'They will be playing football when you ___ at the stadium tomorrow.',
          'arrive',
          ['will arrive', 'arrived', 'will be arriving'],
          'Sau when nói về tương lai, dùng hiện tại đơn arrive. Will đã có ở vế chính, không lặp lại trong vế when. Arrived là quá khứ, không khớp với tomorrow.',
        ),
        ask(
          'Câu phủ định đúng của “He will be using his computer.” là gì?',
          'He won’t be using his computer.',
          [
            'He will be don’t using his computer.',
            'He doesn’t will be using his computer.',
            'He won’t using his computer.',
          ],
          'Not gắn vào will thành won’t, còn be using giữ nguyên. Don’t và doesn’t không đi cùng will. Câu cuối mất be nên thiếu một mảnh.',
        ),
        ask(
          '___ in the library all afternoon tomorrow?',
          'Will your sister be studying',
          ['Will be your sister studying', 'Will your sister studying', 'Does your sister will be studying'],
          'Chỉ will đứng trước chủ ngữ your sister, còn be studying ở sau. Câu thiếu be hoặc đảo cả will be đều sai, và does không dùng cùng will.',
        ),
        ask(
          'Câu nào nghĩa là: bạn đến rồi tôi mới bắt đầu nấu?',
          'When you come, I’ll cook dinner.',
          [
            'When you come, I’ll be cooking dinner.',
            'I’ll be cooking when you come.',
            'You’ll come while I’m cooking.',
          ],
          'Will cook kể việc bắt đầu sau khi bạn đến. Will be cooking và while I’m cooking đều cho thấy việc nấu đã bắt đầu từ trước.',
        ),
        ask(
          'Lan ___ sixteen next month.',
          'will be',
          ['will be being', 'will being', 'will is'],
          'Tuổi là một trạng thái, và đây là sự thật tương lai, nên chỉ cần will be. Be không dùng dạng tiếp diễn ở nghĩa này, và sau will không dùng is.',
        ),
        ask(
          'Phần nào sai trong câu: “I will be wait for you when the train arrives.”?',
          'wait',
          ['will be', 'when', 'arrives'],
          'Sau be phải là V-ing, nên sửa thành waiting. Arrives là hiện tại đơn sau when, đúng quy tắc. Will be cũng đúng, chỉ thiếu mảnh cuối.',
        ),
        ask(
          '“Can I call you at nine tonight?” “No, I ___ on a plane then.”',
          'will be sitting',
          ['will sitting', 'will be sit', 'will sat'],
          'Lúc chín giờ người nói đang ở giữa chuyến bay nên không nghe máy được, vì vậy dùng will be sitting. Ba dạng còn lại thiếu be hoặc thiếu -ing, và sat là V2.',
        ),
        ask(
          'Ghép đúng câu: “This time / tomorrow / I / fly / to New York.”',
          'This time tomorrow, I will be flying to New York.',
          [
            'This time tomorrow, I will be fly to New York.',
            'This time tomorrow, I flying to New York.',
            'This time tomorrow, I will flying to New York.',
          ],
          'This time tomorrow là dấu hiệu của tương lai tiếp diễn, nên fly thành will be flying. Ba câu còn lại đều thiếu một trong ba mảnh will, be, V-ing.',
        ),
        ask(
          'Tìm câu SAI.',
          'I will be call you when I get home.',
          [
            'I will call you when I get home.',
            'I will be sleeping when you get home.',
            'Will you be sleeping at ten?',
          ],
          'Sau will be phải là V-ing, còn ở đây ý là về đến nhà rồi mới gọi, nên chỉ cần will call. “Will be call” ghép lẫn hai cấu trúc.',
        ),
      ],
      tip: 'Có giờ cụ thể và việc đang dở: will be V-ing. Vừa quyết định, hứa: will V.',
    },
  ],
});
