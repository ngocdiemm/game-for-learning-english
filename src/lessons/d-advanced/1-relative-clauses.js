/* D.I: Mệnh đề quan hệ */
defineChapter('advanced', {
  id: 'relative-clauses',
  title: 'Mệnh đề quan hệ',
  blurb: 'Ghép hai câu thành một để nói rõ người nào, vật nào.',
  lessons: [
    {
      id: 'who-which-that',
      title: 'Who, which, that',
      english: 'Defining relative clauses',
      goal: 'Bạn dùng who, which, that để nói rõ đang nhắc đến người nào, vật nào.',
      cards: [
        {
          title: 'Người mà, cái mà',
          text: `<b>Mệnh đề quan hệ</b> là một cụm có chủ ngữ và động từ, đứng ngay sau danh từ để cho biết <b>người nào, vật nào</b>.
> The man who lives next door is a pilot. | Người đàn ông sống bên cạnh là phi công.
- “Who lives next door” nói rõ là người đàn ông nào.
Tiếng Việt có thể bỏ “mà”. Tiếng Anh cần từ nối khi nó làm chủ ngữ.
! The man lives next door is a pilot. | Hai động từ chính, thiếu who.`,
          check: ask(
            'The girl ___ is my cousin.',
            'who sells tickets',
            ['sells tickets', 'she sells tickets', 'who she sells tickets'],
            'Câu đã có động từ chính là is, nên phần “bán vé” phải thành mệnh đề quan hệ có who. Thiếu who thì câu có hai động từ chính. Who đã làm chủ ngữ nên không thêm she.',
          ),
        },
        {
          title: 'Chọn từ nối nào?',
          text: `= danh từ + who/which/that + V
# Từ | Dùng cho
# who | người
# which | vật, con vật
# that | người và vật
> I have a friend who speaks Thai. | Tôi có một người bạn nói được tiếng Thái.
> This is the bus which goes to Hue. | Đây là chuyến xe đi Huế.
! The bus who goes to Hue | Xe là vật, dùng which hoặc that.
- That rất hay dùng khi nói.`,
          check: ask(
            'I’m looking for a shop ___ sells umbrellas.',
            'which',
            ['who', 'what', 'it'],
            'A shop là vật nên từ nối là which (hoặc that). Who chỉ dùng cho người. What không đứng sau danh từ để nối câu. It chỉ là đại từ thường, không nối được hai ý.',
          ),
        },
        {
          title: 'Ghép hai câu',
          text: `Tìm từ lặp lại, thay nó bằng who/which/that, rồi đặt cả cụm <b>ngay sau danh từ</b>.
- The boy won. + <b>He</b> wore a red hat.
> The boy who wore a red hat won. | Cậu bé đội mũ đỏ đã thắng.
! The boy who he wore a red hat won. | Who đã thay cho he, bỏ he đi.
! The boy won who wore a red hat. | Mệnh đề quan hệ cần đứng sát danh từ của nó.`,
          check: ask(
            'Ghép: “The phone is broken. It was on the table.”',
            'The phone that was on the table is broken.',
            [
              'The phone that it was on the table is broken.',
              'The phone was on the table is broken.',
              'The phone is that was on the table broken.',
            ],
            'That thay cho it và đứng ngay sau the phone, còn is broken là phần chính của câu. Giữ lại it sẽ thừa chủ ngữ. Bỏ that thì câu có hai động từ chính là was và is.',
          ),
        },
        {
          title: 'Động từ chia theo danh từ',
          text: `Who, which, that không có số ít hay số nhiều. Động từ sau chúng chia theo <b>danh từ đứng trước</b>.
= người/vật số ít + who/that + V-s
= người/vật số nhiều + who/that + V
> I know a man who works here. | Tôi biết một người đàn ông làm ở đây.
> I know two men who work here. | Tôi biết hai người đàn ông làm ở đây.
! people who likes music | People là số nhiều. Sửa: people who like music.`,
          check: ask(
            'Children who ___ enough sleep learn better.',
            'get',
            ['gets', 'getting', 'they get'],
            'Who thay cho children là số nhiều, nên động từ là get, không thêm -s. “Getting” thiếu be để làm động từ chính. They bị thừa vì who đã là chủ ngữ của mệnh đề.',
          ),
        },
        {
          title: 'Khi nào nên dùng that?',
          text: `Mệnh đề trong bài này gọi là <b>mệnh đề xác định</b>. Thiếu nó thì người nghe không biết là ai, cái gì. Vì vậy <b>không có dấu phẩy</b>.
Thường dùng <b>that</b> sau: all, everything, something, nothing, the only, và so sánh nhất.
> Everything that happened was funny. | Mọi chuyện xảy ra đều buồn cười.
! Everything what happened | What không đứng sau danh từ hay đại từ. Sửa: everything that happened.`,
          check: ask(
            'There’s nothing ___ can help him now.',
            'that',
            ['what', 'who', 'it'],
            'Sau nothing dùng that làm chủ ngữ cho can help. What không đứng sau một danh từ hay đại từ như nothing. Who chỉ dùng cho người, còn nothing chỉ sự vật.',
          ),
        },
      ],
      story: {
        title: 'Người đàn ông bán bóng',
        lines: [
          [
            'There is a man <b>who sells</b> balloons near the gate.',
            'Có một người đàn ông bán bóng bay gần cổng.',
          ],
          ['He has a small dog <b>that wears</b> a red hat.', 'Ông có một chú chó nhỏ đội mũ đỏ.'],
          [
            'Children <b>who buy</b> a balloon can play with the dog.',
            'Những đứa trẻ mua bóng có thể chơi với chú chó.',
          ],
          [
            'Last night there was a storm <b>which broke</b> his lamp.',
            'Tối qua có một cơn bão làm hỏng đèn của ông.',
          ],
          [
            'The people <b>that work</b> at the next stall gave him a new one.',
            'Những người làm ở quầy bên cạnh đã tặng ông cái mới.',
          ],
          [
            'He said it was the best thing <b>that</b> happened all year.',
            'Ông nói đó là điều tuyệt nhất trong cả năm.',
          ],
        ],
        checks: [
          ask(
            'Vì sao câu 3 dùng “who buy” mà không dùng “who buys”?',
            'Vì who thay cho children, số nhiều.',
            ['Vì who luôn đi với động từ không -s.', 'Vì sau đó có can play.', 'Vì a balloon là số ít.'],
            'Động từ sau who chia theo danh từ đứng trước. Children là số nhiều nên dùng buy. Ở câu 1, a man là số ít nên có who sells. Tân ngữ a balloon không ảnh hưởng tới động từ.',
          ),
          ask(
            'Trong câu 4, có thể thay which bằng từ nào?',
            'that',
            ['who', 'what', 'it'],
            'Which ở đây chỉ a storm, là vật, và mệnh đề không có dấu phẩy nên that thay được. Who chỉ dùng cho người. What và it không làm từ nối sau danh từ.',
          ),
        ],
      },
      practice: [
        ask(
          'The woman ___ teaches us English is from Canada.',
          'who',
          ['which', 'she', 'what'],
          'The woman là người và từ cần điền làm chủ ngữ cho teaches, nên dùng who. Which dùng cho vật. She không nối được hai phần câu. What không đứng sau danh từ.',
        ),
        ask(
          'This is the train ___ stops at every station.',
          'that',
          ['who', 'it', 'what'],
          'The train là vật nên dùng that (hoặc which). Who chỉ dùng cho người. It làm câu thành hai câu dính nhau. What nghĩa là “cái mà” và không cần danh từ phía trước.',
        ),
        ask(
          'Câu nào đúng?',
          'The boy who broke the window said sorry.',
          [
            'The boy broke the window said sorry.',
            'The boy who he broke the window said sorry.',
            'The boy which broke the window said sorry.',
          ],
          'Câu có động từ chính said, nên “làm vỡ cửa sổ” phải là mệnh đề với who. Thiếu who thì thừa động từ chính. Who đã là chủ ngữ nên bỏ he. Which không dùng cho người.',
        ),
        ask(
          'Phần nào sai trong câu: “I like films who make me laugh.”',
          'who',
          ['I like', 'make', 'laugh'],
          'Films là vật nên từ nối phải là which hoặc that: films that make me laugh. Make đúng vì films là số nhiều. Laugh đúng vì make đi với động từ nguyên dạng.',
        ),
        ask(
          'Dịch câu: “Người sống ở đây là bác sĩ.”',
          'The person who lives here is a doctor.',
          [
            'The person lives here is a doctor.',
            'The person who live here is a doctor.',
            'Who the person lives here is a doctor.',
          ],
          'The person cần who để nối với lives here, và số ít nên động từ có -s. Bỏ who là lỗi dịch từng từ, vì tiếng Việt không cần “mà”. Who luôn đứng sau danh từ.',
        ),
        ask(
          'People who ___ near the park often hear the music.',
          'live',
          ['lives', 'living', 'they live'],
          'People là danh từ số nhiều nên sau who dùng live. Nhiều người thêm -s vì who trông giống số ít. “Living” thiếu be, còn they thừa vì who đã làm chủ ngữ.',
        ),
        ask(
          'Ghép: “I met a man. He makes wooden toys.”',
          'I met a man who makes wooden toys.',
          [
            'I met a man who he makes wooden toys.',
            'I met a man makes wooden toys.',
            'I met who a man makes wooden toys.',
          ],
          'Who thay cho he và đứng ngay sau a man. Giữ lại he thì có hai chủ ngữ. Bỏ who thì met và makes thành hai động từ không có từ nối.',
        ),
        ask(
          'She said something ___ surprised everyone.',
          'that',
          ['what', 'who', 'it'],
          'Sau something dùng that để làm chủ ngữ cho surprised. What không đi sau một từ mà nó bổ nghĩa. Who chỉ người. It sẽ làm hai câu dính vào nhau không có từ nối.',
        ),
        ask(
          'Câu nào đúng?',
          'The bag that was under the chair is mine.',
          [
            'The bag is mine that it was under the chair.',
            'The bag that was under the chair it is mine.',
            'The bag that under the chair was is mine.',
          ],
          'Mệnh đề “that was under the chair” đứng sát the bag, rồi đến phần chính is mine. Không thêm it vì the bag đã là chủ ngữ. Trong mệnh đề, was đứng trước cụm chỉ nơi chốn.',
        ),
        ask(
          'Vì sao câu “The students who is late must wait” sai?',
          'Vì students là số nhiều, cần are.',
          ['Vì who phải đổi thành which.', 'Vì thiếu they sau who.', 'Vì must phải đổi thành musts.'],
          'Động từ sau who chia theo danh từ đứng trước, ở đây là the students, nên phải là who are late. Students là người nên who đúng. Must không bao giờ thêm -s.',
        ),
        ask(
          'A vegetarian is a person ___ meat.',
          'who doesn’t eat',
          ['doesn’t eat', 'who don’t eat', 'which doesn’t eat'],
          'A person là một người nên cần who và doesn’t. Đây là cách định nghĩa rất hay gặp. Thiếu who thì câu có hai động từ chính. Which không dùng cho người.',
        ),
        ask(
          'Trong “The keys that were on the desk are gone”, động từ chính của cả câu là từ nào?',
          'are',
          ['were', 'keys', 'that'],
          'Phần chính là “The keys are gone”. Were nằm trong mệnh đề quan hệ “that were on the desk”, chỉ để nói rõ chìa khóa nào. Keys là danh từ, còn that là từ nối.',
        ),
        ask(
          'It’s the only shop ___ opens on Sunday.',
          'that',
          ['who', 'what', 'where'],
          'Sau the only thường dùng that, và nó làm chủ ngữ cho opens. Where không làm chủ ngữ được. Who chỉ dùng cho người, còn what không đứng sau danh từ shop.',
        ),
        ask(
          'Câu nào cần mệnh đề quan hệ để người nghe hiểu đang nói về ai?',
          'The nurse who helped me was kind.',
          ['My mother was kind to me.', 'Tom was kind to the nurse.', 'I was kind to her brother.'],
          'Chỉ nói “the nurse” thì chưa rõ y tá nào, nên “who helped me” xác định người đó. My mother, Tom và I đã rõ là ai. Ba câu kia cũng không có mệnh đề quan hệ.',
        ),
      ],
      tip: 'Who cho người, which cho vật, that cho cả hai. Đã có who thì bỏ he, she.',
    },
    {
      id: 'omit-pronoun',
      title: 'Khi nào bỏ được who, that?',
      english: 'Object relative clauses',
      goal: 'Bạn phân biệt từ nối làm chủ ngữ hay tân ngữ và biết khi nào được bỏ nó.',
      cards: [
        {
          title: 'Làm chủ ngữ hay tân ngữ?',
          text: `Nhìn từ đứng <b>ngay sau</b> who/which/that.
- Sau nó là <b>động từ</b>: nó là chủ ngữ (S).
- Sau nó là <b>một chủ ngữ khác</b>: nó là tân ngữ (O).
> the man who called me | người đàn ông đã gọi cho tôi
> the man who I called | người đàn ông mà tôi đã gọi
Câu đầu: người đó gọi. Câu sau: tôi gọi.`,
          check: ask(
            'Trong “the cake that Mai made”, that đóng vai trò gì?',
            'tân ngữ của made',
            ['chủ ngữ của made', 'chủ ngữ của cake', 'bổ ngữ của Mai'],
            'Ngay sau that là Mai, chủ ngữ của made, nên that chỉ thứ được làm ra và là tân ngữ. Nếu sau that là động từ, như the cake that fell, thì that mới là chủ ngữ.',
          ),
        },
        {
          title: 'Tân ngữ thì bỏ được',
          text: `Khi từ nối là <b>tân ngữ</b>, bạn có thể bỏ nó. Khi nói, người ta bỏ rất nhiều.
= danh từ + (who/which/that) + S + V
> The film (that) we saw was great. | Bộ phim chúng tôi xem rất hay.
Khi từ nối là <b>chủ ngữ</b>, phải giữ.
> The film that won was great. | Bộ phim đoạt giải rất hay.
! The film won was great. | That là chủ ngữ của won, không bỏ được.`,
          check: ask(
            'Câu nào bỏ được that?',
            'The bag that I bought is too small.',
            [
              'The bag that fell is mine.',
              'The bus that goes to town is late.',
              'The dog that bit him ran away.',
            ],
            'Trong “that I bought”, đã có chủ ngữ I nên that là tân ngữ và bỏ được. Ba câu kia có động từ ngay sau that (fell, goes, bit), nghĩa là that làm chủ ngữ, phải giữ.',
          ),
        },
        {
          title: 'Không lặp lại tân ngữ',
          text: `Từ nối đã thay cho tân ngữ, nên <b>không</b> thêm it, him, her, them ở cuối. Bỏ từ nối cũng vậy.
> The book I read was sad. | Quyển sách tôi đọc rất buồn.
! The book that I read it was sad. | Thừa it.
! The people we met them were nice. | Thừa them.
- Kiểm tra: động từ read đã có tân ngữ là the book ở phía trước.`,
          check: ask(
            'The shoes ___ are too tight.',
            'I bought yesterday',
            ['I bought them yesterday', 'that I bought them yesterday', 'which bought I yesterday'],
            'The shoes đã là thứ được mua, nên sau bought không thêm them. Có hay không có that thì quy tắc này vẫn vậy. Trong mệnh đề, chủ ngữ I vẫn đứng trước động từ bought.',
          ),
        },
        {
          title: 'Whom trong văn trang trọng',
          text: `<b>Whom</b> là dạng tân ngữ của who, dùng trong văn trang trọng. Khi nói, người ta dùng who, that hoặc bỏ hẳn.
> The lady whom we met was kind. | Quý bà mà chúng tôi gặp rất tốt bụng.
> The lady we met was kind. | Người phụ nữ chúng tôi gặp rất tốt bụng.
! The lady whom helped us | Từ nối làm chủ ngữ của helped. Sửa: who helped us.`,
          check: ask(
            'The doctor ___ helped my son was very patient.',
            'who',
            ['whom', 'which', 'he'],
            'Ngay sau chỗ trống là động từ helped, vậy từ nối làm chủ ngữ và phải là who. Whom chỉ làm tân ngữ. Which không dùng cho người, còn he không nối được câu.',
          ),
        },
        {
          title: 'Giới từ đứng ở đâu?',
          text: `Động từ có giới từ (talk to, wait for) thì <b>giữ giới từ</b>, thường ở cuối mệnh đề.
= danh từ + (that) + S + V + giới từ
> The man I talked to was friendly. | Người đàn ông tôi nói chuyện cùng rất thân thiện.
Trang trọng: giới từ đứng trước <b>whom/which</b>.
> The man to whom I talked was friendly. | Người mà tôi đã trò chuyện rất thân thiện.
! the man to that I talked, the man to who I talked | Sau giới từ chỉ có whom, which.`,
          check: ask(
            'That’s the bus I’m waiting ___.',
            'for',
            ['for it', 'it', 'that'],
            'Wait cần for, nên for phải ở lại cuối câu dù từ nối đã bỏ. Thêm it là thừa, vì the bus đã là thứ được chờ. Tiếng Việt “chờ xe” không có giới từ nên rất dễ quên for.',
          ),
        },
      ],
      story: {
        title: 'Tấm ảnh cũ',
        lines: [
          [
            'This is a photo <b>I took</b> at the funfair last year.',
            'Đây là tấm ảnh mình chụp ở công viên năm ngoái.',
          ],
          ['The girl <b>who is holding</b> the balloon is my sister.', 'Cô bé đang cầm bóng là em gái mình.'],
          ['The boy <b>she’s talking to</b> is Minh.', 'Cậu bé em ấy đang nói chuyện cùng là Minh.'],
          ['The hat <b>that he’s wearing</b> was a prize.', 'Cái mũ cậu ấy đội là một giải thưởng.'],
          [
            'He won it in a game <b>that nobody understood</b>!',
            'Cậu ấy thắng nó trong một trò không ai hiểu!',
          ],
          ['It’s the photo <b>I love</b> most.', 'Đó là tấm ảnh mình thích nhất.'],
        ],
        checks: [
          ask(
            'Từ nối ở câu nào KHÔNG bỏ được?',
            'Câu 2: who is holding',
            ['Câu 4: that he’s wearing', 'Câu 5: that nobody understood', 'Cả câu 4 và câu 5'],
            'Ở câu 2, sau who là động từ is, nên who làm chủ ngữ và phải giữ. Ở câu 4 và 5, sau that đã có chủ ngữ he và nobody, vì vậy that là tân ngữ và bỏ được.',
          ),
          ask(
            'Vì sao câu 3 kết thúc mệnh đề bằng to?',
            'Vì talk cần to, và giới từ được giữ lại.',
            ['Vì to bắt đầu một to V.', 'Vì to thay cho Minh.', 'Vì mệnh đề quan hệ nào cũng có to.'],
            'Ta nói talk to somebody. Khi người được nhắc đứng lên trước, to vẫn ở lại sau động từ. Đây không phải to V vì sau nó là is. Mệnh đề chỉ có giới từ khi động từ cần giới từ.',
          ),
        ],
      },
      practice: [
        ask(
          'The pizza ___ was cold.',
          'we ordered',
          ['we ordered it', 'ordered we', 'that ordered'],
          'We ordered đứng ngay sau the pizza, từ nối that đã được bỏ vì là tân ngữ. Không thêm it vì the pizza chính là thứ được gọi. “That ordered” khiến pizza thành người gọi món.',
        ),
        ask(
          'Câu nào đúng?',
          'The people I work with are friendly.',
          [
            'The people I work are friendly.',
            'The people I work with them are friendly.',
            'The people with that I work are friendly.',
          ],
          'Work with somebody cần with, nên with ở lại cuối mệnh đề. Bỏ with thì mất nghĩa “cùng”. Thêm them là thừa. Sau giới từ không dùng that, chỉ dùng whom.',
        ),
        ask(
          'Có thể bỏ who trong câu nào?',
          'The singer who we saw was amazing.',
          [
            'The singer who won was amazing.',
            'The girl who sings here is amazing.',
            'The man who called was angry.',
          ],
          'Who we saw có chủ ngữ we, nên who là tân ngữ và bỏ được. Ở ba câu kia, động từ won, sings, called đứng ngay sau who, tức là who làm chủ ngữ và bắt buộc phải giữ.',
        ),
        ask(
          'Phần nào sai trong câu: “The jacket that she gave me it is warm.”',
          'it',
          ['that', 'she gave', 'is warm'],
          'That đã thay cho the jacket làm tân ngữ của gave, nên it bị thừa: The jacket that she gave me is warm. That có thể giữ hoặc bỏ, còn is warm là phần chính của câu.',
        ),
        ask(
          'Dịch câu: “Quyển sách tôi đang đọc rất hay.”',
          'The book I’m reading is very good.',
          [
            'The book I’m reading it is very good.',
            'The book is reading is very good.',
            'I’m reading the book is very good.',
          ],
          'Danh từ the book đứng trước, rồi đến mệnh đề I’m reading, cuối cùng là is very good. Không thêm it. “I’m reading the book is” có hai động từ chính mà không có từ nối.',
        ),
        ask(
          'The house ___ belongs to a doctor.',
          'that has a blue door',
          ['has a blue door', 'it has a blue door', 'that it has a blue door'],
          'That làm chủ ngữ của has nên không bỏ được. Nếu bỏ, câu có hai động từ chính là has và belongs. That đã thay cho the house nên không cần thêm it.',
        ),
        ask(
          'Ghép: “The girl is my niece. You spoke to her.”',
          'The girl you spoke to is my niece.',
          [
            'The girl you spoke is my niece.',
            'The girl you spoke to her is my niece.',
            'The girl to who you spoke is my niece.',
          ],
          'Bỏ her, giữ to: the girl you spoke to. Quên to là sai vì ta nói speak to somebody. Nếu đưa to lên trước thì phải dùng whom: to whom you spoke, không phải who.',
        ),
        ask(
          'Trong văn trang trọng: “The person to ___ I wrote did not reply.”',
          'whom',
          ['who', 'that', 'which'],
          'Ngay sau giới từ to và nói về người thì dùng whom. Who và that không đứng ngay sau giới từ. Which đứng được sau giới từ nhưng chỉ dùng cho vật.',
        ),
        ask(
          'Câu nào bỏ từ nối ĐÚNG cách?',
          'The song you sent me is beautiful.',
          [
            'The song makes me happy is beautiful.',
            'The man lives there is my uncle.',
            'The bus goes to school is full.',
          ],
          'The song you sent me có chủ ngữ you, nên từ nối là tân ngữ và được bỏ. Ở ba câu còn lại, từ nối phải làm chủ ngữ cho makes, lives, goes, nên không bỏ được.',
        ),
        ask(
          'Is this the wallet you were looking ___?',
          'for',
          ['it for', 'for it', 'at it'],
          'Look for là tìm, và for được giữ ở cuối mệnh đề. The wallet đã là thứ được tìm, nên thêm it ở bất kỳ chỗ nào đều thừa. Người nói ngầm bỏ that trước you.',
        ),
        ask(
          '“The man that I helped” khác “the man that helped me” ở điểm nào?',
          'Câu đầu tôi giúp, câu sau ông ấy giúp.',
          ['Câu đầu ông ấy giúp, câu sau tôi giúp.', 'Hai cụm có cùng nghĩa.', 'Chỉ khác ở mức trang trọng.'],
          'Trong that I helped, chủ ngữ là I nên tôi là người giúp. Trong that helped me, that làm chủ ngữ và chỉ the man, nên ông ấy giúp. Trật tự từ quyết định ai làm việc đó.',
        ),
        ask(
          'The hotel ___ was near the beach.',
          'we stayed in',
          ['we stayed', 'we stayed in it', 'which we stayed'],
          'Stay in a hotel cần giới từ in, nên in ở lại cuối mệnh đề: the hotel we stayed in. Có which mà thiếu in vẫn sai. Thêm it thì lặp lại the hotel.',
        ),
        ask(
          'Vì sao câu “The teacher whom taught me has retired” sai?',
          'Vì từ nối làm chủ ngữ, phải là who.',
          ['Vì whom chỉ dùng cho vật.', 'Vì phải bỏ hẳn từ nối.', 'Vì taught phải đổi thành was taught.'],
          'Sau từ nối là động từ taught, nên từ nối là chủ ngữ: the teacher who taught me. Whom là dạng tân ngữ của người. Vì là chủ ngữ nên cũng không được bỏ.',
        ),
        ask(
          'Viết lại tự nhiên khi nói: “This is the friend with whom I live.”',
          'This is the friend I live with.',
          [
            'This is the friend I live.',
            'This is the friend with I live.',
            'This is the friend with that I live.',
          ],
          'Khi nói, ta bỏ whom và đưa with xuống cuối: the friend I live with. Bỏ luôn with thì mất nghĩa “sống cùng”. Đứng ngay sau with không thể là I hay that.',
        ),
      ],
      tip: 'Sau từ nối là động từ thì giữ, sau từ nối là chủ ngữ khác thì bỏ được.',
    },
    {
      id: 'where-when-whose',
      title: 'Where, when, whose',
      english: 'Where, when, why, whose',
      goal: 'Bạn nối câu về nơi chốn, thời gian, lý do và sở hữu mà không lặp từ.',
      cards: [
        {
          title: 'Where: nơi mà',
          text: `<b>Where</b> đứng sau danh từ chỉ nơi chốn và thay cho “ở đó” (there, in it).
= nơi chốn + where + S + V
> This is the school where I studied. | Đây là trường nơi tôi đã học.
! the school where I studied there | Where đã có nghĩa “ở đó”, bỏ there.
! the school where I studied in | Bỏ in. Hoặc nói: the school I studied in.`,
          check: ask(
            'That’s the café ___ we first met.',
            'where',
            ['which', 'when', 'who'],
            'Sau chỗ trống là câu đủ ý “we first met” và cần nghĩa “ở đó”, nên dùng where. Which phải kèm giới từ: in which we first met. When chỉ thời gian, who chỉ người.',
          ),
        },
        {
          title: 'Where hay which?',
          text: `Nhìn phần sau từ nối: có <b>thiếu</b> chủ ngữ hoặc tân ngữ không?
- Đủ S, V, O: dùng <b>where</b>.
- Còn thiếu: dùng <b>which/that</b>.
> The town where I live is small. | Thị trấn nơi tôi sống nhỏ.
> The town that I visited was small. | Thị trấn tôi ghé thăm nhỏ.
- Visit cần tân ngữ, đó chính là the town.
= where = in/at/on + which
> the town in which I live | thị trấn mà tôi sống`,
          check: ask(
            'Da Lat is a city ___ I love.',
            'that',
            ['where', 'in which', 'when'],
            'Love cần tân ngữ, và tân ngữ chính là a city, nên dùng that (hoặc which). Where và in which nghĩa là “ở đó”, làm love thiếu tân ngữ. Có từ chỉ nơi chốn chưa chắc đã dùng where.',
          ),
        },
        {
          title: 'When và why',
          text: `<b>When</b> đứng sau danh từ chỉ thời gian: day, year, time. <b>Why</b> đứng sau the reason.
= the day/year + when + S + V
= the reason + why + S + V
> I remember the day when we met. | Tôi nhớ ngày chúng ta gặp nhau.
> That’s the reason why I left. | Đó là lý do tôi rời đi.
- Khi nói, có thể bỏ when, why: the day we met, the reason I left.`,
          check: ask(
            '2020 was the year ___ my son was born.',
            'when',
            ['which', 'where', 'what'],
            'The year chỉ thời gian và “my son was born” đã đủ ý, nên dùng when. Which cần giới từ: in which. Where chỉ nơi chốn, còn what không đứng sau danh từ.',
          ),
        },
        {
          title: 'Whose: của người đó',
          text: `<b>Whose</b> thay cho his, her, its, their. Ngay sau whose là <b>danh từ</b>, không có mạo từ.
= danh từ + whose + danh từ + V
> I know a boy whose mother is a pilot. | Tôi biết một cậu bé có mẹ là phi công.
! a boy who his mother is a pilot | Đổi who his thành whose.
! a boy whose the mother is a pilot | Bỏ the.
- Whose dùng được cho cả vật: a house whose roof is red.`,
          check: ask(
            'The woman ___ car was stolen called the police.',
            'whose',
            ['who', 'who her', 'which'],
            'Chiếc xe là của người phụ nữ, và ngay sau chỗ trống là danh từ car, nên dùng whose. “Who her” là cách dịch từng từ. Who và which không diễn tả sở hữu.',
          ),
        },
        {
          title: 'Whose khác who’s',
          text: `Hai từ này đọc giống nhau nhưng khác hẳn.
# Từ | Nghĩa | Sau nó
# whose | của ai, mà ... của | danh từ
# who’s | who is, who has | V-ing, V3, tính từ
> The man whose dog barks is my boss. | Người có con chó hay sủa là sếp tôi.
> The man who’s walking a dog is my boss. | Người đang dắt chó là sếp tôi.
! the man who’s dog barks | Dịch thử “who is dog” là thấy sai.`,
          check: ask(
            'Do you know the girl ___ singing on the stage?',
            'who’s',
            ['whose', 'who', 'which is'],
            'Sau chỗ trống là singing nên cần who is, viết tắt là who’s. Whose phải đi với danh từ. Who đứng một mình thì thiếu is. Which không dùng cho người.',
          ),
        },
      ],
      story: {
        title: 'Nơi mọi chuyện bắt đầu',
        lines: [
          ['This is the funfair <b>where</b> my parents met.', 'Đây là công viên nơi bố mẹ tôi gặp nhau.'],
          [
            'Mum remembers the night <b>when</b> it rained and all the lights went out.',
            'Mẹ nhớ cái đêm trời mưa và mọi ngọn đèn đều tắt.',
          ],
          [
            'She was standing next to a man <b>whose</b> umbrella was broken.',
            'Mẹ đứng cạnh một người đàn ông có chiếc ô bị hỏng.',
          ],
          ['That’s the reason <b>why</b> they shared hers.', 'Đó là lý do hai người dùng chung ô của mẹ.'],
          ['The café <b>where</b> they had tea is still here.', 'Quán cà phê nơi họ uống trà vẫn còn đây.'],
          ['It’s a place <b>that</b> our family loves.', 'Đó là một nơi gia đình tôi yêu thích.'],
        ],
        checks: [
          ask(
            'Vì sao câu 6 dùng that chứ không dùng where, dù a place là nơi chốn?',
            'Vì loves đang thiếu tân ngữ.',
            ['Vì a place là số ít.', 'Vì câu ở thì hiện tại.', 'Vì where chỉ đi với the.'],
            'Trong “our family loves”, động từ loves cần tân ngữ, và that chính là tân ngữ đó. Where chỉ dùng khi phần sau đã đủ ý, như câu 5: they had tea. Số ít hay mạo từ không ảnh hưởng.',
          ),
          ask(
            'Có thể tách câu 3 thành hai câu nào?',
            'She was standing next to a man. His umbrella was broken.',
            [
              'She was standing next to a man. He was broken.',
              'She was standing next to a man. Her umbrella was broken.',
              'She was standing next to a man. Who is umbrella?',
            ],
            'Whose thay cho his: chiếc ô là của người đàn ông. Ô của mẹ thì không hỏng, vì sau đó hai người dùng chung ô của bà. Whose không phải là who is.',
          ),
        ],
      },
      practice: [
        ask(
          'The hospital ___ my mum works is near here.',
          'where',
          ['which', 'when', 'whose'],
          'My mum works đã đủ ý, chỉ thiếu “ở đó”, nên dùng where. Nếu dùng which thì phải có giới từ: which my mum works in. When chỉ thời gian, whose cần danh từ theo sau.',
        ),
        ask(
          'Sunday is the day ___ we visit our grandparents.',
          'when',
          ['where', 'which', 'whose'],
          'The day chỉ thời gian và phần sau đủ chủ ngữ, động từ, tân ngữ, nên dùng when. Where chỉ nơi chốn. Which một mình thiếu giới từ on. Whose nói về sở hữu.',
        ),
        ask(
          'I have a friend ___ brother plays the drums.',
          'whose',
          ['who', 'who’s', 'who his'],
          'Người anh em là của bạn tôi, sau chỗ trống là danh từ brother, nên dùng whose. Who’s là who is, đọc giống nhưng sai nghĩa. “Who his” là lỗi dịch từng từ.',
        ),
        ask(
          'Câu nào đúng?',
          'This is the room where I sleep.',
          [
            'This is the room where I sleep in.',
            'This is the room where I sleep there.',
            'This is the room which I sleep.',
          ],
          'Where đã bao gồm nghĩa “ở trong đó”, nên không thêm in hay there. Dùng which thì phải giữ in: which I sleep in. Câu có which mà thiếu in vì vậy cũng sai.',
        ),
        ask(
          'Phần nào sai trong câu: “The man whose the bike is red is my teacher.”',
          'whose the bike',
          ['The man', 'is red', 'my teacher'],
          'Sau whose là danh từ không có mạo từ: whose bike is red. Whose đã giữ vai trò như his, mà ta không nói “his the bike”. Các phần còn lại của câu đều đúng.',
        ),
        ask(
          'Hoi An is a town ___ many tourists visit.',
          'which',
          ['where', 'when', 'in which'],
          'Visit cần tân ngữ, và which thay cho a town làm tân ngữ đó. Where hay in which nghĩa là “ở đó” nên visit bị thiếu tân ngữ. Đừng thấy địa danh là chọn where ngay.',
        ),
        ask(
          'Tell me the reason ___ you’re angry.',
          'why',
          ['which', 'because', 'what'],
          'Sau the reason dùng why (hoặc bỏ hẳn từ nối). Because đã mang nghĩa “vì” nên không ghép với the reason ở đây. What không đứng sau danh từ, còn which thiếu giới từ for.',
        ),
        ask(
          'Dịch câu: “Tôi biết một cô gái có bố là đầu bếp.”',
          'I know a girl whose father is a chef.',
          [
            'I know a girl who father is a chef.',
            'I know a girl has father is a chef.',
            'I know a girl who’s father is a chef.',
          ],
          'Bố của cô gái nên dùng whose + father. Tiếng Việt dùng “có”, nhưng dịch thành has sẽ tạo hai động từ chính. Who’s nghĩa là who is, còn who không diễn tả sở hữu.',
        ),
        ask(
          'Ghép: “The restaurant was full. We wanted to eat there.”',
          'The restaurant where we wanted to eat was full.',
          [
            'The restaurant where we wanted to eat there was full.',
            'The restaurant which we wanted to eat was full.',
            'The restaurant was full where we wanted to eat it.',
          ],
          'Where thay cho there nên bỏ there đi, và mệnh đề đứng ngay sau the restaurant. Which cần giới từ at: which we wanted to eat at. Ta ăn ở nhà hàng, không ăn nhà hàng.',
        ),
        ask(
          'The boy ___ talking to Lan is my neighbour.',
          'who’s',
          ['whose', 'who', 'he’s'],
          'Talking cần be đứng trước, nên dùng who’s, tức là who is. Whose chỉ đứng trước danh từ. Who thiếu is. He’s không nối được mệnh đề vào the boy.',
        ),
        ask(
          'Cách viết trang trọng của “the house where he was born” là gì?',
          'the house in which he was born',
          ['the house which he was born', 'the house in that he was born', 'the house in where he was born'],
          'Where bằng giới từ + which, và ta nói born in a house, nên viết in which. Thiếu in thì which không đủ nghĩa. That và where không đứng ngay sau giới từ in trong mẫu này.',
        ),
        ask(
          'Có thể bỏ từ nối trong câu nào?',
          'I remember the day when she arrived.',
          [
            'I know a man whose son is an actor.',
            'I know a girl who sings well.',
            'I like shops that open early.',
          ],
          'Sau the day, when có thể bỏ: the day she arrived. Whose không bao giờ bỏ được vì mang nghĩa sở hữu. Who và that ở hai câu kia làm chủ ngữ nên phải giữ.',
        ),
        ask(
          'Vì sao câu “The park where I like is closed” sai?',
          'Vì like thiếu tân ngữ, cần that hoặc bỏ từ nối.',
          ['Vì the park phải đi với when.', 'Vì phải thêm there sau like.', 'Vì is phải đổi thành are.'],
          'Like cần một thứ để thích, đó là the park, nên nói the park that I like hoặc the park I like. Where chỉ dùng khi câu đã đủ ý. Thêm there vẫn không cho like tân ngữ.',
        ),
        ask(
          'Trees ___ leaves turn yellow look beautiful in autumn.',
          'whose',
          ['which', 'that', 'which their'],
          'Lá là của cây và ngay sau chỗ trống là danh từ leaves, nên dùng whose. Whose dùng được cho cả vật. “Which their” dịch từng từ, còn which và that không diễn tả sở hữu.',
        ),
      ],
      tip: 'Sau từ nối còn thiếu tân ngữ thì which, đã đủ ý thì where hoặc when.',
    },
    {
      id: 'non-defining',
      title: 'Mệnh đề có dấu phẩy',
      english: 'Non-defining relative clauses',
      goal: 'Bạn thêm thông tin phụ bằng dấu phẩy và không dùng that ở đó.',
      cards: [
        {
          title: 'Thông tin thêm',
          text: `<b>Mệnh đề không xác định</b> chỉ thêm thông tin. Bỏ nó đi, người nghe vẫn biết đang nói về ai, cái gì.
= danh từ, + who/which... , + phần còn lại
> My mother, who is 60, still works. | Mẹ tôi, năm nay 60 tuổi, vẫn đi làm.
- Ai cũng chỉ có một mẹ, nên “who is 60” là thông tin phụ.
- Dấu phẩy đứng ở <b>cả hai đầu</b>. Khi nói, ta ngắt giọng ở đó.`,
          check: ask(
            'Câu nào đặt dấu phẩy đúng?',
            'Tom, who lives next door, is a chef.',
            [
              'Tom, who lives next door is a chef.',
              'Tom who lives, next door is a chef.',
              'Tom who lives next door is, a chef.',
            ],
            'Tom đã rõ là ai, nên “who lives next door” là thông tin phụ và cần dấu phẩy ở cả hai đầu. Thiếu dấu thứ hai thì câu bị đứt. Dấu phẩy không cắt giữa động từ và phần sau nó.',
          ),
        },
        {
          title: 'Không dùng that, không bỏ',
          text: `Hai điều cấm trong mệnh đề có dấu phẩy:
- Không dùng <b>that</b>.
- Không bỏ từ nối, dù nó là tân ngữ.
> Hue, which I visited last year, is lovely. | Huế, nơi tôi đến thăm năm ngoái, rất đẹp.
! Hue, that I visited last year, is lovely. | Đổi that thành which.
! Hue, I visited last year, is lovely. | Phải có which.
Người thì dùng <b>who</b> (hoặc whom khi trang trọng).`,
          check: ask(
            'My bike, ___ I bought in May, is already broken.',
            'which',
            ['that', 'what', 'it'],
            'Có dấu phẩy ở hai đầu nên đây là thông tin phụ, chỉ dùng which cho vật. That bị cấm sau dấu phẩy trong mẫu này. What và it không nối được mệnh đề vào my bike.',
          ),
        },
        {
          title: 'Where, when, whose có dấu phẩy',
          text: `Các từ nối khác vẫn dùng được khi thông tin là phụ.
> Hoi An, where I was born, is famous for its lanterns. | Hội An, nơi tôi sinh ra, nổi tiếng với đèn lồng.
> Mr Ba, whose shop is on our street, sells kites. | Ông Ba, người có cửa hàng ở phố tôi, bán diều.
> In May, when it is hot, we swim a lot. | Vào tháng Năm, khi trời nóng, chúng tôi bơi nhiều.
- <b>Tên riêng</b> thường đi với mệnh đề có dấu phẩy.`,
          check: ask(
            'Lan, ___ father is a pilot, travels a lot.',
            'whose',
            ['who', 'that', 'which'],
            'Người bố là của Lan và sau chỗ trống là danh từ father, nên dùng whose. Who không diễn tả sở hữu. That không dùng sau dấu phẩy ở đây, còn which không chỉ người.',
          ),
        },
        {
          title: 'Which chỉ cả câu trước',
          text: `<b>Which</b> sau dấu phẩy có thể thay cho <b>cả sự việc</b> vừa nói, giống “điều đó”.
= câu, + which + V
> He was late again, which made me angry. | Anh ấy lại đến muộn, điều đó làm tôi bực.
! He was late again, that made me angry. | Không dùng that. Sửa: which made me angry.
! He was late again, what made me angry. | What không thay cho cả câu trước.
- Động từ sau which này luôn ở số ít.`,
          check: ask(
            'She passed all her exams, ___ made her parents proud.',
            'which',
            ['that', 'what', 'who'],
            'Điều làm bố mẹ tự hào là cả việc cô ấy đỗ mọi kỳ thi, nên dùng which sau dấu phẩy. That và what không thay cho cả câu trước. Who chỉ người, mà exams không phải người.',
          ),
        },
        {
          title: 'Dấu phẩy làm đổi nghĩa',
          text: `Có hay không có dấu phẩy, câu có thể mang nghĩa khác.
> My brother who lives in Hue is a cook. | Người anh sống ở Huế của tôi là đầu bếp. (tôi có nhiều anh em)
> My brother, who lives in Hue, is a cook. | Anh tôi, sống ở Huế, là đầu bếp. (tôi có một anh)
# Không dấu phẩy | Có dấu phẩy
# nói rõ là ai | thêm thông tin
# dùng được that | không dùng that
# có thể bỏ từ nối | không bỏ`,
          check: ask(
            '“My sister, who works in a bank, is getting married.” Bạn hiểu gì?',
            'Người nói có một chị em gái.',
            [
              'Người nói có nhiều chị em gái.',
              'Chưa biết đang nói về chị em nào.',
              'Người nói làm ở ngân hàng.',
            ],
            'Có dấu phẩy nghĩa là “who works in a bank” chỉ thêm thông tin, my sister đã đủ rõ, vậy người nói chỉ có một chị em gái. Nếu có nhiều, câu sẽ không có dấu phẩy.',
          ),
        },
      ],
      story: {
        title: 'Bác Tư lái tàu',
        lines: [
          [
            'Uncle Tu, <b>who</b> is 70, drives the little train at the funfair.',
            'Bác Tư, năm nay 70 tuổi, lái đoàn tàu nhỏ ở công viên.',
          ],
          [
            'The train, <b>which</b> he painted himself, is bright green.',
            'Đoàn tàu, do chính bác sơn, có màu xanh lá tươi.',
          ],
          [
            'His wife, <b>whose</b> cakes are famous, has a stall near the station.',
            'Vợ bác, người có món bánh nổi tiếng, mở quầy gần ga.',
          ],
          [
            'On Sundays, <b>when</b> the park is full, their grandson helps them.',
            'Chủ nhật, khi công viên đông khách, cháu trai giúp họ.',
          ],
          [
            'Last week he fixed the old bell, <b>which</b> made everyone happy.',
            'Tuần trước cậu ấy sửa chiếc chuông cũ, điều đó làm ai cũng vui.',
          ],
        ],
        checks: [
          ask(
            'Vì sao câu 2 không thể dùng that thay cho which?',
            'Vì mệnh đề có dấu phẩy, thông tin phụ.',
            ['Vì the train là vật.', 'Vì which làm chủ ngữ của painted.', 'Vì câu có himself.'],
            'Trong mệnh đề không xác định, that không được dùng. Đoàn tàu là vật không phải lý do, vì câu không dấu phẩy vẫn cho dùng that với vật. Which ở đây là tân ngữ của painted.',
          ),
          ask(
            'Trong câu 5, which thay cho điều gì?',
            'việc cậu ấy sửa chiếc chuông',
            ['cậu cháu trai', 'tuần trước', 'mọi người'],
            'Which đứng sau dấu phẩy và chỉ cả sự việc vừa kể: chuông được sửa nên ai cũng vui. Which không dùng cho người như cậu cháu trai. Everyone là người cảm thấy vui, không phải nguyên nhân.',
          ),
        ],
      },
      practice: [
        ask(
          'My father, ___ is a farmer, gets up at five.',
          'who',
          ['which', 'that', 'he'],
          'My father là người và mệnh đề có dấu phẩy, nên chỉ dùng who. That không đi với mệnh đề có dấu phẩy. Which dùng cho vật. He không nối được phần thêm vào câu.',
        ),
        ask(
          'Da Nang, ___ is by the sea, has beautiful beaches.',
          'which',
          ['where', 'that', 'it'],
          'Which làm chủ ngữ cho is. Where không làm chủ ngữ được, dù Đà Nẵng là nơi chốn. That không dùng sau dấu phẩy trong mệnh đề thêm thông tin. It thì không có vai trò nối.',
        ),
        ask(
          'Câu nào đúng?',
          'My car, which is ten years old, still runs well.',
          [
            'My car, that is ten years old, still runs well.',
            'My car, is ten years old, still runs well.',
            'My car, which it is ten years old, still runs well.',
          ],
          'Thông tin phụ về my car cần which và hai dấu phẩy. That không dùng được ở đây. Không được bỏ từ nối, và cũng không thêm it vì which đã làm chủ ngữ.',
        ),
        ask(
          'Phần nào sai trong câu: “Anna, that I met in Hue, is coming to visit us.”',
          'that',
          ['I met', 'in Hue', 'is coming'],
          'Anna là tên riêng, đã rõ là ai, nên mệnh đề có dấu phẩy và phải dùng who (hoặc whom). That chỉ dùng trong mệnh đề không có dấu phẩy. Các phần còn lại đều đúng.',
        ),
        ask(
          'It rained all day, ___ ruined our picnic.',
          'which',
          ['that', 'what', 'it'],
          'Which thay cho cả việc trời mưa suốt ngày. That và what không làm được việc này sau dấu phẩy. Dùng it thì hai câu độc lập chỉ nối bằng dấu phẩy, đó cũng là một lỗi.',
        ),
        ask(
          'Hanoi, ___ my grandparents live, is cold in January.',
          'where',
          ['which', 'that', 'when'],
          'My grandparents live đã đủ ý, chỉ cần nghĩa “ở đó”, nên dùng where. Which cần thêm in. That không đứng sau dấu phẩy ở đây. When chỉ thời gian, mà Hà Nội là nơi chốn.',
        ),
        ask(
          'Câu nào cần dấu phẩy quanh mệnh đề quan hệ?',
          'My mum who loves tea never drinks coffee.',
          [
            'The man who called you is here.',
            'I need a bag that is light.',
            'People who smoke get ill more often.',
          ],
          'My mum đã rõ là ai, nên who loves tea là thông tin phụ và cần hai dấu phẩy. Ở ba câu kia, mệnh đề cho biết người nào hoặc vật nào, bỏ đi thì mất ý, nên không có dấu phẩy.',
        ),
        ask(
          'Ghép: “Mr Nam teaches maths. His son is in my class.”',
          'Mr Nam, whose son is in my class, teaches maths.',
          [
            'Mr Nam, who son is in my class, teaches maths.',
            'Mr Nam whose the son is in my class teaches maths.',
            'Mr Nam, that his son is in my class, teaches maths.',
          ],
          'His son thành whose son, và tên riêng Mr Nam đi với hai dấu phẩy. Sau whose không có the. “That his” sai cả vì that không đứng sau dấu phẩy lẫn vì phải dùng whose.',
        ),
        ask(
          '“The students, who were tired, went home.” Câu này có nghĩa gì?',
          'Tất cả học sinh đều mệt và về nhà.',
          ['Chỉ những học sinh mệt mới về.', 'Không học sinh nào về nhà.', 'Học sinh về nhà rồi mới mệt.'],
          'Dấu phẩy cho biết who were tired chỉ là thông tin thêm về cả nhóm, nên mọi học sinh đều mệt và về. Không có dấu phẩy thì mới là chỉ nhóm học sinh bị mệt.',
        ),
        ask(
          'Câu nào bỏ từ nối được?',
          'The cake that you made was great.',
          [
            'Lan’s cake, which you tried, was great.',
            'My aunt, who you met, is a chef.',
            'Hue, which I love, is quiet.',
          ],
          'Câu không có dấu phẩy và that là tân ngữ nên bỏ được: the cake you made. Ba câu kia có dấu phẩy, từ nối luôn phải giữ dù nó cũng là tân ngữ của động từ.',
        ),
        ask(
          'Dịch câu: “Nam đến muộn, điều đó làm cô giáo ngạc nhiên.”',
          'Nam came late, which surprised the teacher.',
          [
            'Nam came late, what surprised the teacher.',
            'Nam came late, that surprised the teacher.',
            'Nam came late, which it surprised the teacher.',
          ],
          '“Điều đó” chỉ cả sự việc trước, nên dùng dấu phẩy và which. What và that không thay cho cả câu trước. Which đã là chủ ngữ của surprised, vì vậy không thêm it.',
        ),
        ask(
          'Our teacher, ___ we all like, is leaving in June.',
          'who',
          ['that', 'which', '(không cần từ nào)'],
          'Có dấu phẩy nên từ nối bắt buộc phải có, dù nó là tân ngữ của like. Người thì dùng who. That không dùng ở đây, which chỉ dùng cho vật.',
        ),
        ask(
          'Vì sao “My mother that is a nurse is 50” nghe sai?',
          'Vì “my mother” đã rõ, cần dấu phẩy và who.',
          ['Vì that không bao giờ dùng cho người.', 'Vì is xuất hiện hai lần.', 'Vì phải dùng which cho mẹ.'],
          'Không dấu phẩy nghĩa là đang phân biệt mẹ này với mẹ khác, điều vô lý. Câu đúng: My mother, who is a nurse, is 50. That vẫn dùng cho người khi không có dấu phẩy.',
        ),
        ask(
          'In 2015, ___ we moved here, there was no bridge.',
          'when',
          ['where', 'which', 'that'],
          'In 2015 chỉ thời gian và we moved here đã đủ ý, nên dùng when. Where chỉ nơi chốn. Which thiếu vai trò trong câu vì không còn chỗ trống nào. That không đứng sau dấu phẩy ở mẫu này.',
        ),
      ],
      tip: 'Có dấu phẩy thì không that, không bỏ từ nối.',
    },
    {
      id: 'reduced-relative',
      title: 'Rút gọn mệnh đề quan hệ',
      english: 'Reduced relative clauses',
      goal: 'Bạn rút gọn mệnh đề quan hệ thành V-ing, V3 hoặc to V và đọc hiểu được chúng.',
      cards: [
        {
          title: 'Rút gọn để làm gì?',
          text: `Khi từ nối làm <b>chủ ngữ</b>, ta có thể bỏ nó và đổi động từ sang dạng ngắn. Câu gọn hơn, rất hay gặp khi viết.
> The man who is standing there is my boss. | Người đàn ông đang đứng kia là sếp tôi.
> The man standing there is my boss. | Người đàn ông đứng kia là sếp tôi.
= danh từ + V-ing/V3 + ...
! The man stands there is my boss. | Chỉ bỏ who là chưa đủ, phải đổi sang standing.`,
          check: ask(
            'Câu rút gọn đúng của “The girl who is playing the piano is Mai” là gì?',
            'The girl playing the piano is Mai.',
            [
              'The girl plays the piano is Mai.',
              'The girl is playing the piano is Mai.',
              'The girl who playing the piano is Mai.',
            ],
            'Bỏ cả who và is, giữ lại playing ngay sau the girl. Giữ is thì câu có hai động từ chính. Giữ who mà bỏ is cũng sai, vì who playing thiếu be.',
          ),
        },
        {
          title: 'V-ing: nghĩa chủ động',
          text: `Danh từ <b>tự làm</b> việc đó thì dùng <b>V-ing</b>. Mệnh đề gốc có thể là tiếp diễn hoặc thì đơn.
= danh từ + V-ing
# Đầy đủ | Rút gọn
# people who live here | people living here
# a sign that says “Closed” | a sign saying “Closed”
- Phủ định: <b>not</b> đứng trước V-ing.
> Students not wearing a uniform must wait. | Học sinh không mặc đồng phục phải đợi.`,
          check: ask(
            'Anyone ___ a ticket can enter now.',
            'having',
            ['has', 'have', 'who having'],
            'Câu gốc là anyone who has a ticket. Khi bỏ who, has đổi thành having. Để nguyên has thì câu có hai động từ chính là has và can enter. Who having vừa giữ who vừa dùng V-ing nên sai.',
          ),
        },
        {
          title: 'V3: nghĩa bị động',
          text: `Danh từ <b>bị hoặc được</b> làm việc đó thì dùng <b>V3</b>. Bỏ cả từ nối và be.
= danh từ + V3
> The house built in 1990 is big. | Ngôi nhà được xây năm 1990 rất to.
- Dạng đầy đủ: the house <b>which was</b> built in 1990.
> The food served here is spicy. | Đồ ăn phục vụ ở đây cay.
! the house building in 1990 | Nhà không tự xây. Sửa: built.
! the house was built in 1990 is big | Bỏ which thì bỏ luôn was.`,
          check: ask(
            'The letter ___ by my grandfather is in this box.',
            'written',
            ['writing', 'wrote', 'was written'],
            'Lá thư được viết, và có by chỉ người làm, nên dùng V3 written. Writing mang nghĩa chủ động, như thể lá thư tự viết. “Was written” làm câu có hai động từ chính là was và is.',
          ),
        },
        {
          title: 'To V sau first, last, only',
          text: `Sau <b>the first, the second, the last, the only</b> và <b>so sánh nhất</b>, mệnh đề quan hệ thường rút gọn thành <b>to V</b>.
= the first/last/only + (danh từ) + to V
> She was the first person to arrive. | Cô ấy là người đầu tiên đến.
> He’s always the last to leave. | Anh ấy luôn là người cuối cùng ra về.
To V cũng nói về việc cần làm:
> I have a letter to write. | Tôi có một lá thư phải viết.`,
          check: ask(
            'Nam was the only student ___ the question.',
            'to answer',
            ['answer', 'answered', 'to answering'],
            'Sau the only student, mệnh đề “who answered” rút gọn thành to answer. “Answered” đứng đó khi đã bỏ who sẽ làm thừa động từ chính. Sau to dùng động từ nguyên dạng.',
          ),
        },
        {
          title: 'Khi nào không rút gọn?',
          text: `Không dùng cách này khi từ nối là <b>tân ngữ</b>. Khi đó chỉ bỏ từ nối.
> The book I read was sad. | Quyển sách tôi đọc rất buồn.
! the book reading | Sai nghĩa: sách không đọc.
Nếu sau who/which là <b>be + cụm giới từ</b>, chỉ cần bỏ cả hai:
> The keys on the table are mine. | Chùm chìa khóa trên bàn là của tôi.
Mẹo chọn: tự làm thì V-ing, được làm thì V3.`,
          check: ask(
            'Rút gọn “The boys who are in the garden are my cousins”.',
            'The boys in the garden are my cousins.',
            [
              'The boys being in the garden my cousins.',
              'The boys who in the garden are my cousins.',
              'The boys are in the garden are my cousins.',
            ],
            'Sau who are là cụm giới từ in the garden, nên bỏ cả who và are. Giữ who mà bỏ are hay giữ are mà bỏ who đều sai. Động từ chính are my cousins phải còn nguyên.',
          ),
        },
      ],
      story: {
        title: 'Biển báo trong công viên',
        lines: [
          [
            'People <b>waiting</b> for the big wheel stand behind a yellow line.',
            'Những người chờ vòng quay lớn đứng sau vạch vàng.',
          ],
          [
            'There is a sign <b>saying</b> “No food on the ride”.',
            'Có tấm biển ghi “Không mang đồ ăn lên trò chơi”.',
          ],
          ['The seats <b>painted</b> blue are for families.', 'Những ghế sơn xanh dành cho gia đình.'],
          [
            'Bags <b>left</b> on the seats are taken to the office.',
            'Túi bị bỏ quên trên ghế được mang tới văn phòng.',
          ],
          ['Tonight Mai was the first person <b>to get on</b>.', 'Tối nay Mai là người đầu tiên lên.'],
          ['The man <b>selling</b> tickets gave her a balloon.', 'Người bán vé tặng cô ấy một quả bóng.'],
        ],
        checks: [
          ask(
            'Vì sao câu 3 dùng painted mà câu 6 dùng selling?',
            'Ghế được sơn, còn người đàn ông tự bán.',
            [
              'Câu 3 ở quá khứ, câu 6 ở hiện tại.',
              'Ghế là số nhiều, người đàn ông là số ít.',
              'Paint không có dạng V-ing.',
            ],
            'V3 mang nghĩa bị động: the seats which are painted. V-ing mang nghĩa chủ động: the man who was selling. Thời gian và số ít hay số nhiều không quyết định việc chọn dạng nào.',
          ),
          ask(
            'Dạng đầy đủ của “Bags left on the seats” là gì?',
            'Bags which are left on the seats',
            [
              'Bags which leave on the seats',
              'Bags which are leaving on the seats',
              'Bags whose left on the seats',
            ],
            'Left ở đây là V3 của leave, mang nghĩa bị động: túi bị để lại. Dạng đầy đủ cần be: which are left. Which leave nghĩa là túi tự rời đi. Whose phải đi với danh từ.',
          ),
        ],
      },
      practice: [
        ask(
          'The woman ___ next to Tom is his aunt.',
          'sitting',
          ['sits', 'is sitting', 'sat down is'],
          'Người phụ nữ tự ngồi nên dùng V-ing: the woman sitting next to Tom. Sits hoặc is sitting sẽ thành động từ chính thứ hai, trong khi câu đã có is his aunt.',
        ),
        ask(
          'The cakes ___ in this shop are delicious.',
          'made',
          ['making', 'make', 'are made'],
          'Bánh được làm ra nên dùng V3 made, rút gọn từ which are made. Making có nghĩa bánh tự làm. “Are made” làm câu có hai động từ chính, vì đã có are delicious.',
        ),
        ask(
          'Rút gọn “the students who live in the city”.',
          'the students living in the city',
          [
            'the students live in the city',
            'the students lived by the city',
            'the students who living in the city',
          ],
          'Live là việc học sinh tự làm nên đổi thành living và bỏ who. “The students live in the city” là một câu hoàn chỉnh, không còn là cụm danh từ. Who living thì thừa who.',
        ),
        ask(
          'Phần nào sai trong câu: “The bridge building in 2010 is already closed.”',
          'building',
          ['The bridge', 'in 2010', 'is already closed'],
          'Cây cầu được xây chứ không tự xây, nên phải dùng V3: the bridge built in 2010. In 2010 đi với built là đúng. Phần chính is already closed không có lỗi.',
        ),
        ask(
          'She was the first woman ___ the race.',
          'to win',
          ['win', 'to winning', 'who win'],
          'Sau the first woman dùng to V: to win the race. Dạng đầy đủ là who won, không phải who win. Sau to là động từ nguyên dạng nên “to winning” cũng sai.',
        ),
        ask(
          'Câu nào đúng?',
          'The boy carrying the box is Minh.',
          [
            'The boy carried the box is Minh.',
            'The boy carries the box is Minh.',
            'The boy is carrying the box is Minh.',
          ],
          'Cậu bé tự mang hộp nên rút gọn thành carrying. Carries và is carrying đều tạo thêm động từ chính. Carried theo sau the boy cũng bị hiểu là động từ quá khứ, làm câu có hai động từ chính.',
        ),
        ask(
          'Dạng đầy đủ của “the car stolen last night” là gì?',
          'the car which was stolen last night',
          [
            'the car which stole last night',
            'the car which was stealing last night',
            'the car whose stolen last night',
          ],
          'Stolen là V3 nên mang nghĩa bị động, và last night cho biết quá khứ: which was stolen. Which stole hay was stealing sẽ có nghĩa chiếc xe đi ăn trộm. Whose cần danh từ theo sau.',
        ),
        ask(
          'Passengers ___ to Hue must change here.',
          'travelling',
          ['travelled', 'travel', 'are travelling'],
          'Hành khách tự đi nên dùng V-ing, rút gọn từ who are travelling. Travelled mang nghĩa bị động hoặc quá khứ, không hợp. Travel và are travelling tạo thêm một động từ chính bên cạnh must change.',
        ),
        ask(
          'Câu nào KHÔNG rút gọn thành V-ing hay V3 được?',
          'the film that we watched',
          ['the man who is waiting', 'the photo which was taken here', 'people who work at night'],
          'Trong that we watched, that là tân ngữ, nên chỉ bỏ that: the film we watched. Ba cụm kia có từ nối làm chủ ngữ: the man waiting, the photo taken here, people working at night.',
        ),
        ask(
          'Dịch câu: “Ngôn ngữ được nói ở đây là tiếng Pháp.”',
          'The language spoken here is French.',
          [
            'The language speaking here is French.',
            'The language is spoken here is French.',
            'The language spoke here is French.',
          ],
          'Ngôn ngữ được nói nên dùng V3 spoken, và bỏ cả which lẫn is. Speaking mang nghĩa chủ động. Spoke là V2, không diễn tả bị động. Câu chỉ có một động từ chính là is French.',
        ),
        ask(
          'Students ___ their homework must stay after class.',
          'not finishing',
          ['don’t finish', 'no finishing', 'not finish'],
          'Phủ định của dạng rút gọn là not + V-ing. Don’t finish cần có who ở trước: students who don’t finish. No không đứng trước V-ing trong mẫu này, còn finish phải có -ing.',
        ),
        ask(
          'Rút gọn “The books which are on the shelf are old”.',
          'The books on the shelf are old.',
          [
            'The books are on the shelf are old.',
            'The books which on the shelf are old.',
            'The books on the shelf old.',
          ],
          'Sau which are là cụm giới từ, nên bỏ cả which và are thứ nhất. Are thứ hai là động từ chính nên phải giữ. Chỉ bỏ một trong hai từ which hoặc are đều làm câu sai.',
        ),
        ask(
          'Trong “The man arrested yesterday was my neighbour”, ai bị bắt?',
          'người hàng xóm',
          ['người bị hàng xóm bắt', 'người nói', 'cảnh sát'],
          'Arrested là V3 nên mang nghĩa bị động: the man who was arrested. Người đó chính là my neighbour. Nếu ông ấy đi bắt người khác thì câu phải là the man who arrested someone.',
        ),
        ask(
          'I’m hungry. Is there anything ___?',
          'to eat',
          ['eat', 'eating', 'eaten'],
          'To V sau anything cho biết thứ có thể ăn hoặc cần làm: anything to eat. Eating sẽ có nghĩa là có thứ gì đang ăn. Eaten là đã bị ăn, trái với ý của người đang đói.',
        ),
      ],
      tip: 'Tự làm thì V-ing, được làm thì V3, sau the first thì to V.',
    },
  ],
});
