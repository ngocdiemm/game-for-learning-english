/* D.III: Mệnh đề phụ */
defineChapter('advanced', {
  id: 'clauses',
  title: 'Mệnh đề phụ',
  blurb: 'Lồng một câu vào câu khác để nói lý do, tương phản, mục đích.',
  lessons: [
    {
      id: 'noun-clauses',
      title: 'Cả câu làm danh từ',
      english: 'Noun clauses',
      goal: 'Bạn dùng that, what, if, how... để đưa cả một câu vào vị trí của danh từ.',
      cards: [
        {
          title: 'Mệnh đề danh từ là gì?',
          text: `<b>Mệnh đề</b> là cụm có chủ ngữ và động từ. <b>Mệnh đề danh từ</b> đứng ở chỗ của một danh từ, ví dụ làm tân ngữ.
> I know the answer. | Tôi biết câu trả lời.
> I know that he lives here. | Tôi biết rằng anh ấy sống ở đây.
Cả cụm “that he lives here” trả lời câu hỏi “biết gì?”, giống the answer.
= S + know/think/believe/hope + (that) + S + V
- <b>That</b> giống “rằng, là”, khi làm tân ngữ có thể bỏ.`,
          check: ask(
            'Trong “I think that Mai is right”, tân ngữ của think là gì?',
            'that Mai is right',
            ['Mai', 'right', 'I'],
            'Think cần biết “nghĩ gì”, và câu trả lời là cả cụm that Mai is right. Mai chỉ là chủ ngữ bên trong mệnh đề. Right là tính từ bổ nghĩa cho Mai, còn I là chủ ngữ của think.',
          ),
        },
        {
          title: 'What: điều mà, thứ mà',
          text: `<b>What</b> nghĩa là “điều mà, thứ mà”. Nó đã gồm cả danh từ, nên không cần danh từ đứng trước.
= what + S + V
> What she said was true. | Điều cô ấy nói là đúng.
> I don’t like what you did. | Tôi không thích điều bạn đã làm.
! I believe the thing what he said. | Đã có the thing thì dùng that, hoặc bỏ the thing: I believe what he said.
! That she said was true. | Said thiếu tân ngữ, cần what.`,
          check: ask(
            'I can’t hear ___ you’re saying.',
            'what',
            ['that', 'it that', 'the thing what'],
            'Động từ saying thiếu tân ngữ, nên cần what, nghĩa là “điều mà”. That không lấp được chỗ trống đó. “The thing what” sai vì what không đứng sau danh từ.',
          ),
        },
        {
          title: 'Từ hỏi và trật tự câu kể',
          text: `Where, when, why, how, who cũng mở đầu mệnh đề danh từ. Bên trong luôn là <b>chủ ngữ trước, động từ sau</b>, không có do, does, did.
= từ hỏi + S + V
> I know where she works. | Tôi biết cô ấy làm ở đâu.
> Nobody knows why he left. | Không ai biết vì sao anh ấy đi.
! I know where does she work. | Bỏ does: where she works.
- Có/không thì dùng <b>if</b> hoặc <b>whether</b>: I don’t know if he is home.`,
          check: ask(
            'I don’t remember where ___ my keys.',
            'I put',
            ['did I put', 'put I', 'I did putting'],
            'Bên trong mệnh đề danh từ là trật tự câu kể: I put. Did I put là trật tự của câu hỏi trực tiếp. Put I đảo động từ lên trước chủ ngữ, điều này không đúng với động từ thường.',
          ),
        },
        {
          title: 'Mệnh đề làm chủ ngữ',
          text: `Cả mệnh đề có thể làm <b>chủ ngữ</b>. Động từ chính khi đó chia <b>số ít</b>.
> Where they live is a secret. | Nơi họ sống là bí mật.
> That he won surprised us. | Việc anh ấy thắng làm chúng tôi ngạc nhiên.
Câu bắt đầu bằng that nghe trang trọng. Khi nói, thường dùng <b>it</b>:
= It + be + tính từ + that + S + V
> It’s strange that he won. | Thật lạ là anh ấy thắng.
! He won surprised us. | Mệnh đề làm chủ ngữ không được bỏ that.`,
          check: ask(
            'How they built these towers ___ still a mystery.',
            'is',
            ['are', 'be', 'they are'],
            'Chủ ngữ là cả mệnh đề “how they built these towers”, tính là số ít nên dùng is. Towers đứng sát động từ nhưng không phải chủ ngữ. They are làm câu có hai chủ ngữ.',
          ),
        },
        {
          title: 'Sau be, sau tính từ, whether hay if',
          text: `Mệnh đề danh từ còn đứng sau <b>be</b> và sau <b>tính từ</b>.
> The problem is that we have no time. | Vấn đề là chúng ta không có thời gian.
> I’m sure that she’ll come. | Tôi chắc là cô ấy sẽ đến.
Dùng <b>whether</b>, không dùng if, khi:
- Đứng đầu câu làm chủ ngữ: Whether he comes is not important.
- Sau giới từ: It depends on whether it rains.
! It depends on if it rains. | Văn viết chuẩn dùng whether sau giới từ.`,
          check: ask(
            'Trong văn viết chuẩn: “___ we win or lose is not important.”',
            'Whether',
            ['If', 'That', 'What'],
            'Mệnh đề đứng đầu câu làm chủ ngữ và có ý “thắng hay thua”, nên dùng whether. If không mở đầu mệnh đề làm chủ ngữ. That không đi với or để nêu hai khả năng.',
          ),
        },
      ],
      story: {
        title: 'Bí mật của ngôi nhà gương',
        lines: [
          ['Mai knew <b>that the mirror house was old</b>.', 'Mai biết rằng nhà gương đã cũ.'],
          ['She didn’t know <b>who had built it</b>.', 'Cô ấy không biết ai đã xây nó.'],
          ['<b>What she saw inside</b> was very strange.', 'Điều cô ấy thấy bên trong rất lạ.'],
          [
            'There was a small door, and she wondered <b>where it went</b>.',
            'Có một cánh cửa nhỏ, và cô ấy tự hỏi nó dẫn đi đâu.',
          ],
          [
            '“I’m sure <b>that it’s only a cupboard</b>,” said Tom.',
            '“Mình chắc nó chỉ là cái tủ thôi,” Tom nói.',
          ],
          ['<b>What they found</b> was a box of old tickets!', 'Thứ họ tìm thấy là một hộp vé cũ!'],
        ],
        checks: [
          ask(
            'Vì sao câu 3 dùng “What she saw” mà không dùng “That she saw”?',
            'Vì saw thiếu tân ngữ, what lấp vào.',
            ['Vì câu ở thì quá khứ.', 'Vì that không bao giờ đứng đầu câu.', 'Vì strange chỉ đi với what.'],
            'Saw cần có thứ được thấy, và what vừa nối câu vừa là tân ngữ đó. That không lấp chỗ trống nào, nó chỉ mở đầu một câu đã đủ ý. That vẫn đứng đầu câu được, như That he won surprised us.',
          ),
          ask(
            'Trong câu 4, vì sao là “where it went” chứ không phải “where did it go”?',
            'Vì đây là mệnh đề danh từ, không phải câu hỏi trực tiếp.',
            ['Vì went không có dạng câu hỏi.', 'Vì it chỉ đồ vật.', 'Vì wondered đã ở quá khứ nên bỏ go.'],
            'Sau wondered là mệnh đề danh từ, bên trong dùng trật tự câu kể và không có did. Khi hỏi trực tiếp thì vẫn nói Where did it go? Chủ ngữ là vật hay người không ảnh hưởng.',
          ),
        ],
      },
      practice: [
        ask(
          'I hope ___ you feel better soon.',
          'that',
          ['what', 'which', 'if'],
          'You feel better soon đã là câu đủ ý nên chỉ cần that để nối, that cũng có thể bỏ. What dùng khi câu còn thiếu tân ngữ. Hope không đi với if hay which.',
        ),
        ask(
          'Tell me ___ you want for your birthday.',
          'what',
          ['that', 'the what', 'it what'],
          'Want thiếu tân ngữ, và what nghĩa là “thứ mà” lấp vào chỗ đó. That chỉ nối câu đã đủ ý. What tự đứng làm từ mở đầu nên không thêm it hay the phía trước.',
        ),
        ask(
          'Câu nào đúng?',
          'I know where he lives.',
          ['I know where does he live.', 'I know where lives he.', 'I know where he live.'],
          'Trong mệnh đề danh từ, chủ ngữ he đứng trước động từ và động từ chia bình thường: lives. Does chỉ dùng cho câu hỏi trực tiếp. Bỏ -s ở live là quên chia theo he.',
        ),
        ask(
          'Dịch câu: “Điều anh ấy nói làm tôi buồn.”',
          'What he said made me sad.',
          ['That he said made me sad.', 'The thing what he said made me sad.', 'He said made me sad.'],
          '“Điều anh ấy nói” là what he said, vì said cần tân ngữ. That không lấp được chỗ này. Sau the thing phải là that, không phải what. Câu cuối có hai động từ mà không có từ nối.',
        ),
        ask(
          'It’s a pity ___ you can’t come.',
          'that',
          ['what', 'because of', 'which'],
          'Mẫu It’s + tính từ hoặc danh từ + that nêu cảm nhận về cả một việc. You can’t come đã đủ ý nên không dùng what. Because of phải đi với danh từ, không đi với cả câu.',
        ),
        ask(
          'Phần nào sai trong câu: “What I need are a good night’s sleep.”',
          'are',
          ['What', 'I need', 'a good night’s sleep'],
          'Chủ ngữ là mệnh đề “what I need” và điều được nói tới là một thứ số ít, nên dùng is. What đúng vì need thiếu tân ngữ. Phần cuối là cụm danh từ hoàn chỉnh.',
        ),
        ask(
          'I’m not sure ___ the shop is open today.',
          'if',
          ['what', 'about', 'does'],
          'Not sure và ý “có mở cửa không” cần if hoặc whether. What đòi hỏi câu còn thiếu một phần. About là giới từ nên không đi thẳng với cả câu. Does chỉ dùng cho câu hỏi trực tiếp.',
        ),
        ask(
          '___ the Earth is round is a fact.',
          'That',
          ['What', 'Because', '(không cần từ nào)'],
          'The Earth is round đã đủ ý và cả câu này làm chủ ngữ cho is a fact, nên cần that. Không có that thì câu có hai động từ is mà thiếu từ nối. What cần chỗ thiếu trong mệnh đề.',
        ),
        ask(
          'Our plan depends on ___ we have enough money.',
          'whether',
          ['if that', 'that', 'what'],
          'Sau giới từ on và nêu ý “có đủ tiền không” thì dùng whether. That không đứng sau giới từ. What cần mệnh đề còn thiếu tân ngữ, mà have đã có enough money.',
        ),
        ask(
          'Trong câu “I don’t know why she is angry”, mệnh đề danh từ là phần nào?',
          'why she is angry',
          ['I don’t know', 'she is', 'angry'],
          'Phần trả lời “không biết điều gì” là why she is angry, nó làm tân ngữ cho know. I don’t know là phần chính của câu. She is chỉ là một mảnh bên trong mệnh đề.',
        ),
        ask(
          'Câu nào SAI?',
          'I believe what the story is true.',
          [
            'I believe that the story is true.',
            'I believe the story is true.',
            'I believe what you told me.',
          ],
          'The story is true đã đủ ý nên không dùng what, chỉ dùng that hoặc bỏ that. Câu I believe what you told me đúng vì told me còn thiếu nội dung, và what lấp chỗ đó.',
        ),
        ask(
          'What the children want ___ more time on the rides.',
          'is',
          ['are', 'they want', 'be'],
          'Mệnh đề what the children want làm chủ ngữ và tính số ít, nên dùng is. The children chỉ là chủ ngữ bên trong mệnh đề, dễ làm bạn chọn nhầm are. Be phải được chia.',
        ),
        ask(
          'Ghép: “She passed the exam. It is wonderful.”',
          'It is wonderful that she passed the exam.',
          [
            'It is wonderful what she passed the exam.',
            'She passed the exam is wonderful.',
            'It is wonderful she passed that the exam.',
          ],
          'Dùng it làm chủ ngữ giả rồi đưa việc thật ra sau với that. She passed the exam đã đủ ý nên không dùng what. Để cả câu làm chủ ngữ mà không có that thì sai.',
        ),
        ask(
          'Vì sao “The problem is what we are late” sai?',
          'Vì we are late đã đủ ý, cần that.',
          ['Vì sau is không được có mệnh đề.', 'Vì phải đổi are thành is.', 'Vì what chỉ dùng cho câu hỏi.'],
          'What chỉ dùng khi mệnh đề thiếu một phần, như what we need. We are late không thiếu gì nên viết The problem is that we are late. Sau be vẫn dùng mệnh đề danh từ được.',
        ),
      ],
      tip: 'Mệnh đề đã đủ ý thì that, còn thiếu tân ngữ hay chủ ngữ thì what.',
    },
    {
      id: 'indirect-questions',
      title: 'Câu hỏi gián tiếp',
      english: 'Indirect questions',
      goal: 'Bạn hỏi lịch sự với Could you tell me, Do you know mà không sai trật tự từ.',
      cards: [
        {
          title: 'Hỏi vòng cho lịch sự',
          text: `Hỏi thẳng người lạ có thể nghe cộc. <b>Câu hỏi gián tiếp</b> thêm một cụm mở đầu, giống “Bạn cho tôi hỏi...”.
> Where is the station? | Nhà ga ở đâu?
> Could you tell me where the station is? | Bạn cho tôi hỏi nhà ga ở đâu ạ?
= cụm mở đầu + từ hỏi + S + V
! Could you tell me where is the station? | Chỉ phần mở đầu có trật tự câu hỏi. Sửa: where the station is.`,
          check: ask(
            'Do you know what time ___?',
            'it is',
            ['is it', 'does it', 'it be'],
            'Do you know đã là phần hỏi, nên phần sau dùng trật tự câu kể: it is. “Is it” chỉ đúng khi hỏi thẳng What time is it? Be phải chia theo it. Does không đi với giờ giấc ở đây.',
          ),
        },
        {
          title: 'Bỏ do, does, did',
          text: `Phần sau cụm mở đầu không có <b>do, does, did</b>. Động từ chính tự mang thì.
# Hỏi thẳng | Hỏi gián tiếp
# Where does he live? | Do you know where he lives?
# When did it start? | Can you tell me when it started?
> Do you know how much this costs? | Bạn có biết cái này giá bao nhiêu không?
! Do you know where does he live? | Do đã có ở đầu câu rồi. Sửa: where he lives.`,
          check: ask(
            'Can you tell me when ___?',
            'the show starts',
            ['does the show start', 'starts the show', 'the show start'],
            'Bỏ does và trả đuôi -s cho động từ: the show starts. “Does the show start” chỉ dùng khi hỏi thẳng. “The show start” quên chia theo chủ ngữ số ít.',
          ),
        },
        {
          title: 'Hỏi có hay không: if, whether',
          text: `Câu hỏi không có từ hỏi thì thêm <b>if</b> hoặc <b>whether</b>.
= cụm mở đầu + if/whether + S + V
> Is there a bank near here? | Gần đây có ngân hàng không?
> Do you know if there is a bank near here? | Bạn có biết gần đây có ngân hàng không?
> Could you tell me whether this seat is free? | Cho tôi hỏi ghế này còn trống không ạ?
! Do you know is there a bank? | Thiếu if và sai trật tự.`,
          check: ask(
            'Do you know ___ open on Sundays?',
            'if the museum is',
            ['is the museum', 'if is the museum', 'the museum if is'],
            'Câu hỏi gốc là Is the museum open?, dạng có/không, nên cần if rồi đến chủ ngữ và is. Thiếu if thì hai phần không nối được. “If is the museum” vẫn đảo động từ.',
          ),
        },
        {
          title: 'Các cụm mở đầu và dấu câu',
          text: `Dấu cuối câu tùy vào <b>phần mở đầu</b>.
# Mở đầu | Cuối câu
# Could you tell me... | dấu hỏi
# Do you know... | dấu hỏi
# I wonder... | dấu chấm
# I’d like to know... | dấu chấm
> I wonder where Mai is. | Không biết Mai đang ở đâu nhỉ.
> I’d like to know how much it is. | Tôi muốn biết giá bao nhiêu.
! I wonder where is Mai? | Đây là câu kể.`,
          check: ask(
            'Câu nào đúng cả trật tự từ và dấu câu?',
            'I’d like to know when the bus leaves.',
            [
              'I’d like to know when the bus leaves?',
              'I’d like to know when does the bus leave.',
              'I’d like to know when leaves the bus?',
            ],
            'I’d like to know là lời kể nên kết thúc bằng dấu chấm, và bên trong giữ the bus leaves. Dấu hỏi chỉ dùng khi phần mở đầu là câu hỏi như Do you know. Does phải bỏ.',
          ),
        },
        {
          title: 'Do you think và từ hỏi + to V',
          text: `Với <b>do you think</b>, từ hỏi đứng <b>đầu câu</b>, phần sau vẫn là trật tự câu kể.
= từ hỏi + do you think + S + V?
> Where do you think he is? | Bạn nghĩ anh ấy đang ở đâu?
! Do you think where he is? | Sai vị trí của where.
Khi hỏi cách làm, có thể rút gọn bằng <b>từ hỏi + to V</b>.
> Can you tell me how to get there? | Bạn chỉ giúp tôi cách đến đó được không?
! how to I get there | Đã có to V thì bỏ chủ ngữ.`,
          check: ask(
            'Excuse me, could you tell me how ___ to the big wheel?',
            'to get',
            ['do I get', 'to I get', 'getting'],
            'Sau how có thể dùng to V, nghĩa là “làm thế nào để đến”: how to get. “Do I get” chỉ dùng khi hỏi thẳng. Đã có to V thì không chen chủ ngữ I vào giữa.',
          ),
        },
      ],
      story: {
        title: 'Hỏi đường trong đêm hội',
        lines: [
          [
            '“Excuse me, <b>could you tell me where the ticket office is</b>?” asked Anna.',
            '“Xin lỗi, bạn cho mình hỏi phòng vé ở đâu ạ?” Anna hỏi.',
          ],
          [
            '“It’s next to the café. <b>Do you know how much the tickets are</b>?” said Minh.',
            '“Cạnh quán cà phê. Bạn có biết vé giá bao nhiêu không?” Minh nói.',
          ],
          [
            '“No. <b>I wonder if there is a student price</b>.”',
            '“Không. Không biết có giá cho sinh viên không nhỉ.”',
          ],
          [
            '“There is. <b>Do you know what time the park closes</b>?”',
            '“Có đấy. Bạn có biết mấy giờ công viên đóng cửa không?”',
          ],
          [
            '“At eleven, I think. <b>Where do you think we should go first</b>?”',
            '“Mình nghĩ là mười một giờ. Theo bạn mình nên đi đâu trước?”',
          ],
          [
            '“The big wheel! I’ll show you <b>how to get there</b>.”',
            '“Vòng quay lớn! Mình chỉ bạn cách tới đó.”',
          ],
        ],
        checks: [
          ask(
            'Nếu Minh hỏi thẳng trong câu 4 thì câu hỏi là gì?',
            'What time does the park close?',
            ['What time the park closes?', 'What time closes the park?', 'What time does the park closes?'],
            'Khi hỏi thẳng, does trở lại và đứng trước chủ ngữ, còn close bỏ -s. Trong câu gián tiếp thì ngược lại: không có does và động từ có -s. Mỗi câu chỉ đánh dấu -s một lần.',
          ),
          ask(
            'Vì sao câu 3 kết thúc bằng dấu chấm?',
            'Vì I wonder là lời kể.',
            ['Vì câu có if.', 'Vì Anna đã biết câu trả lời.', 'Vì there is không dùng để hỏi.'],
            'Phần mở đầu quyết định dấu câu. I wonder có trật tự câu kể nên dùng dấu chấm, dù ý là thắc mắc. Do you know if... vẫn có dấu hỏi, vì vậy if không phải lý do.',
          ),
        ],
      },
      practice: [
        ask(
          'Could you tell me where ___?',
          'the toilets are',
          ['are the toilets', 'the toilets is', 'do the toilets'],
          'Sau could you tell me là trật tự câu kể: the toilets are. “Are the toilets” chỉ đúng khi hỏi thẳng. Toilets là số nhiều nên không đi với is.',
        ),
        ask(
          'Do you know who ___?',
          'that man is',
          ['is that man', 'that man be', 'does that man'],
          'Hỏi thẳng là Who is that man?, nhưng sau do you know thì chủ ngữ that man đứng trước is. Giữ nguyên “is that man” là lỗi thường gặp nhất. Be cần được chia thành is.',
        ),
        ask(
          'Đổi “Where does she work?” thành câu hỏi gián tiếp.',
          'Do you know where she works?',
          ['Do you know where does she work?', 'Do you know where she work?', 'Do you know she works where?'],
          'Bỏ does và thêm -s lại cho động từ: she works. Where đứng ngay sau phần mở đầu, không nằm cuối như tiếng Việt “làm ở đâu”. Works phải có -s vì chủ ngữ là she.',
        ),
        ask(
          'Do you know ___ this bus goes to the airport?',
          'if',
          ['that if', 'does', 'what'],
          'Đây là câu hỏi có/không nên dùng if hoặc whether. Does không còn chỗ vì goes đã mang thì. What cần mệnh đề thiếu một phần, mà this bus goes to the airport đã đủ ý.',
        ),
        ask(
          'Phần nào sai trong câu: “Can you tell me how much does it cost?”',
          'does it cost',
          ['Can you', 'tell me', 'how much'],
          'Phần sau tell me phải theo trật tự câu kể: how much it costs. Does bị bỏ và động từ có thêm -s. Phần mở đầu Can you tell me đã đúng.',
        ),
        ask(
          'Dịch câu: “Bạn có biết anh ấy đi đâu rồi không?”',
          'Do you know where he went?',
          ['Do you know where did he go?', 'Do you know where he did went?', 'Do you know he went where?'],
          'Bỏ did nên động từ chính tự mang quá khứ: he went. “Did he go” là trật tự hỏi thẳng. Where không đứng cuối câu như trong tiếng Việt, mà đứng đầu mệnh đề.',
        ),
        ask(
          'I wonder why ___ so quiet tonight.',
          'the park is',
          ['is the park', 'the park be', 'does the park'],
          'I wonder mở đầu một mệnh đề danh từ, nên chủ ngữ the park đứng trước is. Câu này là lời kể và kết thúc bằng dấu chấm. Be phải chia, còn does không đi với tính từ quiet.',
        ),
        ask(
          'Câu nào đúng?',
          'What do you think he wants?',
          ['Do you think what he wants?', 'What do you think does he want?', 'What you think he wants?'],
          'Với do you think, từ hỏi đứng đầu câu, rồi phần sau dùng trật tự câu kể he wants. Chỉ có một trợ động từ do trong câu. Bỏ do thì you think không thành câu hỏi.',
        ),
        ask(
          'Excuse me, I don’t know how ___ this machine. Can you help?',
          'to use',
          ['use', 'do I use', 'to using'],
          'How + to V nghĩa là “cách dùng”. Use đứng một mình thiếu to, giống cách nói tiếng Việt “không biết dùng”. Do I use là hỏi thẳng. Sau to ở đây là động từ nguyên dạng.',
        ),
        ask(
          'Đổi “Is Tom at home?” thành câu gián tiếp với I wonder.',
          'I wonder if Tom is at home.',
          ['I wonder is Tom at home.', 'I wonder if is Tom at home.', 'I wonder that Tom is at home?'],
          'Câu hỏi có/không cần if, theo sau là Tom is. Để is đứng trước Tom là giữ trật tự câu hỏi. That không diễn tả điều đang thắc mắc, và I wonder kết thúc bằng dấu chấm.',
        ),
        ask(
          'Câu nào lịch sự nhất khi hỏi người lạ?',
          'Could you tell me where the exit is, please?',
          ['Where is the exit?', 'Tell me where the exit is.', 'I want to know where the exit is now.'],
          'Could you tell me cùng please làm câu hỏi mềm hơn nhiều. Hỏi thẳng thì đúng ngữ pháp nhưng khá cộc. Tell me là mệnh lệnh, còn I want to know nghe như đòi hỏi.',
        ),
        ask(
          'Can you tell me who ___ the cake?',
          'made',
          ['maked', 'did made', 'make did'],
          'Who là chủ ngữ của mệnh đề nên động từ đứng ngay sau và tự mang quá khứ: who made. Không thêm did. “Did made” còn đánh dấu quá khứ hai lần.',
        ),
        ask(
          'Sau câu nào phải đặt dấu hỏi?',
          'Do you know when he left',
          ['I wonder when he left', 'I’d like to know when he left', 'I don’t know when he left'],
          'Chỉ phần mở đầu Do you know có trật tự câu hỏi nên cần dấu hỏi. Ba câu còn lại mở đầu bằng I và động từ, là lời kể, nên kết thúc bằng dấu chấm.',
        ),
        ask(
          'Have you any idea how long ___?',
          'the film lasts',
          ['does the film last', 'lasts the film', 'the film last'],
          'Have you any idea cũng là một cụm mở đầu, nên phần sau theo trật tự the film lasts. Does chỉ dùng khi hỏi thẳng. The film là số ít nên last phải có -s.',
        ),
      ],
      tip: 'Chỉ đảo một lần ở phần mở đầu, phần sau nói như câu kể.',
    },
    {
      id: 'reason-clauses',
      title: 'Nói lý do',
      english: 'Clauses of reason',
      goal: 'Bạn dùng đúng because, because of, since, as và không ghép because với so.',
      cards: [
        {
          title: 'Because và so',
          text: `<b>Because</b> (vì) mở đầu lý do. <b>So</b> (nên) mở đầu kết quả. Tiếng Việt nói “Vì... nên...”, tiếng Anh chỉ chọn <b>một</b> từ.
= Because + lý do, kết quả
= lý do, so + kết quả
> Because it rained, we went home. | Vì trời mưa nên chúng tôi về nhà.
> It rained, so we went home. | Trời mưa nên chúng tôi về nhà.
! Because it rained, so we went home. | Bỏ because hoặc bỏ so.`,
          check: ask(
            'Because I was tired, ___ to bed early.',
            'I went',
            ['so I went', 'so went', 'and I went'],
            'Đã có because thì phần kết quả không cần so. “Vì... nên...” của tiếng Việt khiến nhiều người thêm so. And cũng thừa, vì because đã nối hai vế với nhau.',
          ),
        },
        {
          title: 'Vị trí và dấu phẩy',
          text: `Vế lý do đứng trước hay sau đều được.
- Đứng <b>trước</b>: có dấu phẩy ở giữa.
- Đứng <b>sau</b>: thường không có dấu phẩy.
> We stayed in because it was cold. | Chúng tôi ở nhà vì trời lạnh.
> Because it was cold, we stayed in. | Vì trời lạnh, chúng tôi ở nhà.
! We stayed in. Because it was cold. | Khi viết, vế because không đứng một mình thành câu.
- Trả lời miệng câu hỏi Why thì được: Because it was cold.`,
          check: ask(
            'Câu nào viết đúng?',
            'Because the bus was late, I missed the film.',
            [
              'Because the bus was late. I missed the film.',
              'Because, the bus was late I missed the film.',
              'The bus was late because, I missed the film.',
            ],
            'Vế because đứng trước thì ngăn với vế chính bằng dấu phẩy. Dùng dấu chấm sẽ để vế lý do đứng một mình. Dấu phẩy không đặt ngay sau because, và câu cuối còn đảo ngược nguyên nhân.',
          ),
        },
        {
          title: 'Because of + danh từ',
          text: `<b>Because</b> đi với cả câu. <b>Because of</b> đi với danh từ, đại từ hoặc V-ing.
= because + S + V
= because of + danh từ/V-ing
> We were late because of the traffic. | Chúng tôi đến muộn vì kẹt xe.
> We were late because the traffic was bad. | Chúng tôi đến muộn vì đường rất đông.
! because of it rained | Có động từ thì bỏ of.
! because the rain | Chỉ có danh từ thì thêm of.
- <b>Due to</b> và <b>owing to</b> dùng giống because of, trang trọng hơn.`,
          check: ask(
            'The match was cancelled ___ the storm.',
            'because of',
            ['because', 'so', 'because it'],
            'Sau chỗ trống chỉ có danh từ the storm, không có động từ, nên dùng because of. Because cần cả câu, ví dụ because there was a storm. So mở đầu kết quả, không phải lý do.',
          ),
        },
        {
          title: 'Since và as',
          text: `<b>Since</b> và <b>as</b> cũng nghĩa là “vì”, thường dùng khi người nghe <b>đã biết</b> lý do. Hay đứng đầu câu.
= Since/As + S + V, S + V
> Since you’re here, let’s start. | Vì bạn đã ở đây, ta bắt đầu thôi.
> As it was late, we took a taxi. | Vì đã muộn, chúng tôi đi taxi.
- Trả lời câu hỏi Why thì chỉ dùng because.
- Since còn nghĩa là “từ khi”: I have lived here since I was ten. Hãy nhìn cả câu.`,
          check: ask(
            'Trong câu nào since nghĩa là “vì”?',
            'Since we have no milk, I’ll drink black coffee.',
            [
              'I haven’t seen her since she moved.',
              'He has worked here since 2020.',
              'It’s been a week since we met.',
            ],
            'Hết sữa là lý do uống cà phê đen, nên since ở câu này là “vì”. Ba câu kia có thì hoàn thành và một mốc bắt đầu, nên since nghĩa là “từ khi”.',
          ),
        },
        {
          title: 'Các cách khác và lỗi thường gặp',
          text: `<b>For this reason, that’s why</b> nêu kết quả sau khi đã nói lý do.
> I was ill. That’s why I didn’t come. | Tôi ốm. Vì thế tôi không đến.
! I was ill. That’s because I didn’t come. | Sai chiều. That’s because mở đầu nguyên nhân.
Vế lý do phải có đủ <b>chủ ngữ và động từ</b>:
! Because tired, I slept. | Thiếu I was. Sửa: Because I was tired.
- <b>Thanks to</b> + danh từ dùng cho kết quả tốt: Thanks to your help, I passed.`,
          check: ask(
            'She studied very hard. ___ she passed.',
            'That’s why',
            ['That’s because', 'Because of', 'Because'],
            'Câu trước là lý do, câu sau là kết quả, nên dùng that’s why. That’s because mở đầu nguyên nhân, ngược chiều. Because of cần danh từ, còn because sẽ biến việc đỗ thành lý do.',
          ),
        },
      ],
      story: {
        title: 'Vì sao vòng quay đứng yên?',
        lines: [
          [
            'The big wheel was closed <b>because of</b> the strong wind.',
            'Vòng quay lớn đóng cửa vì gió mạnh.',
          ],
          [
            '<b>Since</b> we had already bought tickets, we decided to wait.',
            'Vì đã mua vé rồi nên chúng tôi quyết định đợi.',
          ],
          ['Lan was shaking <b>because</b> she had no coat.', 'Lan run lên vì không có áo khoác.'],
          ['Tom had two jackets, <b>so</b> he gave her one.', 'Tom có hai áo khoác nên cho cô ấy một cái.'],
          [
            '<b>As</b> it was getting late, we had some hot soup.',
            'Vì trời đã khuya, chúng tôi ăn chút súp nóng.',
          ],
          [
            'Then the wind stopped. <b>That’s why</b> we finally got on!',
            'Rồi gió ngừng. Vì thế cuối cùng chúng tôi cũng được lên!',
          ],
        ],
        checks: [
          ask(
            'Vì sao câu 1 dùng because of, còn câu 3 dùng because?',
            'Câu 1 có cụm danh từ, câu 3 có cả câu.',
            [
              'Câu 1 nói về thời tiết, câu 3 nói về người.',
              'Câu 1 dùng câu bị động.',
              'Câu 1 trang trọng hơn câu 3.',
            ],
            'The strong wind là cụm danh từ nên cần because of. She had no coat có chủ ngữ và động từ nên dùng because. Chủ đề thời tiết hay con người không quyết định việc chọn này.',
          ),
          ask(
            'Nếu viết lại câu 4 bắt đầu bằng Because thì câu nào đúng?',
            'Because Tom had two jackets, he gave her one.',
            [
              'Because Tom had two jackets, so he gave her one.',
              'Because of Tom had two jackets, he gave her one.',
              'Because he gave her one, Tom had two jackets.',
            ],
            'Because đứng trước lý do và khi đó phải bỏ so. Because of không đi với cả câu. Câu cuối đảo nguyên nhân và kết quả: cho áo không phải lý do Tom có hai áo.',
          ),
        ],
      },
      practice: [
        ask(
          'I took an umbrella ___ it was raining.',
          'because',
          ['because of', 'so', 'due to'],
          'It was raining có chủ ngữ và động từ, và là lý do mang ô, nên dùng because. Because of và due to chỉ đi với danh từ. So mở đầu kết quả.',
        ),
        ask(
          'I was hungry, ___ I made a sandwich.',
          'so',
          ['because', 'because of', 'that’s'],
          'Đói là lý do, làm bánh là kết quả, nên vế sau bắt đầu bằng so. Because sẽ làm việc làm bánh thành nguyên nhân gây đói. Because of phải đi với danh từ.',
        ),
        ask(
          'Câu nào đúng?',
          'Because she was ill, she stayed at home.',
          [
            'Because she was ill, so she stayed at home.',
            'Because of she was ill, she stayed at home.',
            'Because ill, she stayed at home.',
          ],
          'Đã có because thì không dùng so. Because of không đi với câu có động từ. Vế because phải đủ chủ ngữ và động từ, nên “because ill” thiếu she was.',
        ),
        ask(
          'We couldn’t sleep ___ the noise.',
          'because of',
          ['because', 'so', 'because there'],
          'The noise chỉ là danh từ nên dùng because of. Muốn dùng because thì phải có cả câu: because it was noisy. Because there thiếu was. So không mở đầu lý do.',
        ),
        ask(
          'Phần nào sai trong câu: “Because the shop was closed, so we went home.”',
          'so',
          ['Because', 'was closed', 'we went'],
          'Tiếng Anh không ghép because với so như “vì... nên...”. Phần bị thừa là so. Các phần khác đúng thì và đúng trật tự. Nếu muốn giữ so thì phải bỏ because ở đầu.',
        ),
        ask(
          'Viết lại với because of: “We were late because the traffic was heavy.”',
          'We were late because of the heavy traffic.',
          [
            'We were late because of the traffic was heavy.',
            'We were late because the heavy traffic.',
            'We were late of because the heavy traffic.',
          ],
          'Sau because of cần cụm danh từ, nên đổi the traffic was heavy thành the heavy traffic. Giữ was thì lại là cả câu. Bỏ of thì cụm danh từ không nối được.',
        ),
        ask(
          '“Why are you smiling?” “___ I got the job!”',
          'Because',
          ['Since', 'So', 'Because of'],
          'Trả lời câu hỏi Why dùng because. Since dùng khi lý do đã rõ với người nghe, không dùng để trả lời Why. Because of cần danh từ, mà I got the job là cả câu.',
        ),
        ask(
          'Trong “As I don’t have a car, I take the bus”, as nghĩa là gì?',
          'vì',
          ['như là', 'trong khi', 'bằng'],
          'Không có xe là lý do đi xe buýt, nên as nghĩa là “vì”. As còn có nghĩa “như” hoặc “trong khi”, nhưng ở đây hai vế là nguyên nhân và kết quả.',
        ),
        ask(
          'Dịch câu: “Nhờ có Mai, chúng tôi tìm được đường.”',
          'Thanks to Mai, we found the way.',
          [
            'Thanks for Mai, we found the way.',
            'Because Mai, we found the way.',
            'Thanks to Mai, so we found the way.',
          ],
          'Thanks to + danh từ diễn tả kết quả tốt nhờ ai đó. Thanks for là cảm ơn vì. Because thiếu of trước danh từ. Đã có thanks to thì không thêm so.',
        ),
        ask(
          'He didn’t set an alarm. ___ he was late.',
          'That’s why',
          ['That’s because', 'Because of', 'Since'],
          'Quên đặt báo thức là nguyên nhân, đến muộn là kết quả, nên dùng that’s why. That’s because sẽ nói ngược. Since đứng riêng với một vế thì câu chưa hoàn chỉnh.',
        ),
        ask(
          'He was late. ___ he didn’t set an alarm.',
          'That’s because',
          ['That’s why', 'Because of', 'So'],
          'Lần này câu sau là nguyên nhân: không đặt báo thức nên mới muộn, vậy cần that’s because. That’s why và so mở đầu kết quả. Because of không đi với cả câu.',
        ),
        ask(
          'Câu nào dùng because of đúng?',
          'I’m tired because of working late.',
          [
            'I’m tired because of I worked late.',
            'I’m tired because of worked late.',
            'I’m tired because of to work late.',
          ],
          'Because of là cụm giới từ nên theo sau là danh từ hoặc V-ing. I worked late là cả câu, phải dùng because. Động từ worked và to work đều không đứng sau of.',
        ),
        ask(
          '___ everyone is here, we can begin the meeting.',
          'Since',
          ['Because of', 'So', 'Due to'],
          'Everyone is here là cả câu và là lý do ai cũng thấy, nên dùng since. Because of và due to chỉ đi với danh từ. So không đứng đầu câu để nêu lý do.',
        ),
        ask(
          'Vì sao câu “We stayed home because the bad weather” sai?',
          'Vì thiếu of trước cụm danh từ.',
          ['Vì thiếu so ở vế sau.', 'Vì stayed phải đổi thành stay.', 'Vì because phải đứng đầu câu.'],
          'The bad weather không có động từ nên cần because of, hoặc viết because the weather was bad. Because đứng giữa câu là bình thường, và không bao giờ cần thêm so.',
        ),
      ],
      tip: 'Because + cả câu, because of + danh từ. Đã có because thì bỏ so.',
    },
    {
      id: 'contrast-clauses',
      title: 'Nói sự tương phản',
      english: 'Clauses of contrast',
      goal: 'Bạn dùng đúng although, even though, despite, in spite of, while và whereas.',
      cards: [
        {
          title: 'Although và but',
          text: `<b>Although</b> nghĩa là “mặc dù”. Tiếng Việt nói “Mặc dù... nhưng...”, tiếng Anh chỉ dùng <b>một</b> từ.
= Although + S + V, S + V
= S + V, but + S + V
> Although it was cold, we went out. | Mặc dù trời lạnh, chúng tôi vẫn ra ngoài.
> It was cold, but we went out. | Trời lạnh nhưng chúng tôi vẫn ra ngoài.
! Although it was cold, but we went out. | Bỏ although hoặc bỏ but.`,
          check: ask(
            'Although he is rich, ___ a small house.',
            'he lives in',
            ['but he lives in', 'but lives in', 'and he lives in'],
            'Although đã nối hai vế trái ngược nên không thêm but hay and. Đây là lỗi do thói quen nói “mặc dù... nhưng...”. Vế chính vẫn cần chủ ngữ he.',
          ),
        },
        {
          title: 'Though và even though',
          text: `# Từ | Cách dùng
# although | trung tính
# though | giống although, hay dùng khi nói
# even though | nhấn mạnh hơn
> Even though I ate a lot, I’m still hungry. | Dù ăn rất nhiều, tôi vẫn đói.
<b>Though</b> còn đứng <b>cuối câu</b>, nghĩa là “nhưng mà”:
> The food was good. It was expensive, though. | Đồ ăn ngon. Nhưng mà đắt.
! Even I ate a lot, I’m hungry. | Even một mình không nối câu. Sửa: Even though.`,
          check: ask(
            '___ she had a map, she got lost.',
            'Even though',
            ['Even', 'Despite', 'But'],
            'She had a map là cả câu và trái với kết quả, nên cần even though. Even đứng một mình không nối được hai vế. Despite đi với danh từ, còn but không đứng đầu vế thứ nhất.',
          ),
        },
        {
          title: 'Despite và in spite of',
          text: `Hai cụm này cũng nghĩa là “mặc dù”, nhưng đi với <b>danh từ</b> hoặc <b>V-ing</b>.
= despite/in spite of + danh từ/V-ing
> Despite the rain, we had fun. | Dù trời mưa, chúng tôi vẫn vui.
> In spite of being tired, she went on. | Dù mệt, cô ấy vẫn tiếp tục.
! Despite of the rain | Despite không có of.
! Despite it rained | Có động từ thì dùng although.
- Muốn giữ cả câu: despite <b>the fact that</b> it rained.`,
          check: ask(
            '___ the bad weather, the park was full.',
            'Despite',
            ['Although', 'Despite of', 'In spite'],
            'The bad weather là cụm danh từ nên dùng despite. Although cần cả câu có động từ. Despite không bao giờ có of, còn in spite thì bắt buộc có of. Hai cụm này hay bị trộn lẫn.',
          ),
        },
        {
          title: 'Đổi câu qua lại',
          text: `Đổi từ although sang despite bằng ba cách:
# Although... | Despite...
# it was cold | the cold
# the traffic was bad | the bad traffic
# he was ill | being ill
> Although he was ill, he worked. | Dù ốm, anh ấy vẫn làm việc.
> Despite being ill, he worked. | Dù ốm, anh ấy vẫn làm việc.
- Dùng V-ing khi hai vế có <b>cùng chủ ngữ</b>.
! Despite he was ill, he worked. | Sửa: Despite being ill.`,
          check: ask(
            'Câu nào cùng nghĩa với “Although she was busy, she helped me”?',
            'Despite being busy, she helped me.',
            [
              'Despite she was busy, she helped me.',
              'Despite of being busy, she helped me.',
              'Because of being busy, she helped me.',
            ],
            'Hai vế cùng chủ ngữ she nên đổi was busy thành being busy sau despite. Giữ cả câu she was thì phải dùng although. Because of nói lý do, làm đổi nghĩa thành “vì bận”.',
          ),
        },
        {
          title: 'While và whereas: so sánh',
          text: `<b>While</b> và <b>whereas</b> (còn, trong khi) đặt hai người hoặc hai việc <b>khác nhau</b> cạnh nhau, không phải điều bất ngờ.
= S + V, while/whereas + S + V
> Tom likes tea, whereas Anna likes coffee. | Tom thích trà, còn Anna thích cà phê.
> My brother is tall, while I am short. | Anh tôi cao, còn tôi thấp.
- Whereas trang trọng hơn.
- While còn nghĩa “trong lúc”: While I was cooking, he called.`,
          check: ask(
            'My sister loves the city, ___ I prefer the countryside.',
            'whereas',
            ['despite', 'because', 'in spite of'],
            'Câu so sánh sở thích khác nhau của hai người nên dùng whereas. Despite và in spite of không đi với cả câu. Because nêu lý do, mà sở thích của tôi không phải nguyên nhân.',
          ),
        },
      ],
      story: {
        title: 'Nam sợ độ cao',
        lines: [
          [
            '<b>Although</b> Nam was afraid, he got on the roller coaster.',
            'Mặc dù sợ, Nam vẫn lên tàu lượn.',
          ],
          [
            'Lan was laughing, <b>while</b> Nam was holding her arm.',
            'Lan thì cười, còn Nam nắm chặt tay cô ấy.',
          ],
          [
            '<b>Despite</b> the noise, everyone heard him shout.',
            'Dù ồn ào, mọi người đều nghe thấy cậu ấy hét.',
          ],
          [
            '<b>In spite of</b> feeling ill, he wanted to go again!',
            'Dù thấy khó chịu, cậu ấy vẫn muốn đi lần nữa!',
          ],
          [
            '“It was fun. I won’t open my eyes, <b>though</b>,” he said.',
            '“Vui đấy. Nhưng mà mình sẽ không mở mắt đâu,” cậu ấy nói.',
          ],
        ],
        checks: [
          ask(
            'Nếu đổi câu 1 sang despite, câu nào đúng?',
            'Despite being afraid, Nam got on the roller coaster.',
            [
              'Despite Nam was afraid, he got on the roller coaster.',
              'Despite of being afraid, Nam got on the roller coaster.',
              'Despite afraid, but Nam got on the roller coaster.',
            ],
            'Sau despite là danh từ hoặc V-ing, nên was afraid thành being afraid. Giữ cả câu thì phải dùng although. Despite không có of và cũng không đi kèm but.',
          ),
          ask(
            'Trong câu 5, though đóng vai trò gì?',
            'nêu ý trái lại, như “nhưng mà”',
            ['nêu lý do, như “bởi vì”', 'nêu thời gian, như “trong lúc”', 'nêu kết quả, như “cho nên”'],
            'Though đứng cuối câu bổ sung một ý trái với câu trước: vui nhưng sẽ nhắm mắt. Nó không nêu lý do hay kết quả. Cách dùng này rất phổ biến khi nói chuyện.',
          ),
        ],
      },
      practice: [
        ask(
          '___ it was late, the children were still awake.',
          'Although',
          ['Despite', 'Because of', 'But'],
          'It was late là cả câu và trái với việc trẻ còn thức, nên dùng although. Despite và because of đi với danh từ. But không đứng ở vế đầu để nối hai vế.',
        ),
        ask(
          'Câu nào đúng?',
          'Although I was tired, I finished the work.',
          [
            'Although I was tired, but I finished the work.',
            'Although tired I was, but finished the work.',
            'Despite I was tired, I finished the work.',
          ],
          'Although đủ để nối hai vế, không cần but. Despite không đi với cả câu I was tired. Trật tự trong vế although vẫn là chủ ngữ rồi động từ như câu kể.',
        ),
        ask(
          'We enjoyed the trip ___ the high prices.',
          'in spite of',
          ['although', 'in spite', 'even though'],
          'The high prices là cụm danh từ nên cần in spite of hoặc despite. Although và even though đòi hỏi có động từ theo sau. In spite thiếu of thì chưa hoàn chỉnh.',
        ),
        ask(
          'Phần nào sai trong câu: “Despite of the heat, they played football.”',
          'Despite of',
          ['the heat', 'they played', 'football'],
          'Despite đi thẳng với danh từ, không có of: despite the heat. Of chỉ có trong in spite of. Người học hay trộn hai cụm vì chúng cùng nghĩa. Phần còn lại không có lỗi.',
        ),
        ask(
          'Dịch câu: “Mặc dù nhà hàng nhỏ, nó rất nổi tiếng.”',
          'Although the restaurant is small, it is very famous.',
          [
            'Although the restaurant is small, but it is very famous.',
            'Although the restaurant small, it is very famous.',
            'Despite the restaurant is small, it is very famous.',
          ],
          'Although + câu đủ động từ is, vế sau không có but. Tiếng Việt “nhà hàng nhỏ” không cần “là”, nhưng tiếng Anh phải có is. Despite không đi với cả câu.',
        ),
        ask(
          'He didn’t get the job ___ having a lot of experience.',
          'despite',
          ['although', 'even', 'because'],
          'Having là V-ing và kinh nghiệm nhiều trái với kết quả, nên dùng despite. Although ở đây cần he had. Even một mình không nối được. Because vừa sai mẫu vừa sai nghĩa.',
        ),
        ask(
          'Tom is very quiet, ___ his brother talks all the time.',
          'while',
          ['despite', 'so', 'in spite of'],
          'Câu đặt hai anh em khác nhau cạnh nhau nên dùng while hoặc whereas. Despite và in spite of không đi với cả câu. So nêu kết quả, mà việc Tom ít nói không làm em nói nhiều.',
        ),
        ask(
          'Viết lại: “Although the exam was difficult, she passed.”',
          'Despite the difficult exam, she passed.',
          [
            'Despite the exam was difficult, she passed.',
            'Despite of the difficult exam, she passed.',
            'Despite the difficult exam, but she passed.',
          ],
          'Đổi the exam was difficult thành cụm danh từ the difficult exam sau despite. Giữ was thì vẫn là cả câu. Despite không kèm of, và vế sau không thêm but.',
        ),
        ask(
          'The hotel was old. The rooms were clean, ___.',
          'though',
          ['although', 'even though', 'despite'],
          'Ở cuối câu, chỉ though mang nghĩa “nhưng mà”. Although và even though phải mở đầu một vế có chủ ngữ, động từ. Despite cần danh từ hoặc V-ing theo sau.',
        ),
        ask(
          'Trong câu nào while chỉ sự tương phản?',
          'I like tea, while my wife likes coffee.',
          [
            'I fell asleep while I was reading.',
            'He called while we were having dinner.',
            'Don’t use your phone while you are driving.',
          ],
          'Hai sở thích khác nhau được đặt cạnh nhau nên while nghĩa là “còn”. Ở ba câu kia, while đi với thì tiếp diễn và nghĩa là “trong lúc”, nói hai việc xảy ra cùng thời gian.',
        ),
        ask(
          '___ I live near the sea, I can’t swim.',
          'Even though',
          ['Even', 'In spite of', 'Whereas of'],
          'Sống gần biển mà không biết bơi là điều bất ngờ, và I live là cả câu, nên dùng even though. Even không nối câu. In spite of phải đi với V-ing: in spite of living.',
        ),
        ask(
          'Despite the fact that ___, we lost.',
          'we played well',
          ['playing well', 'our good playing', 'to play well'],
          'The fact that mở đầu một câu đủ chủ ngữ và động từ, nên sau nó là we played well. V-ing hoặc danh từ chỉ đứng ngay sau despite khi không có the fact that.',
        ),
        ask(
          'Câu nào hợp nghĩa nhất?',
          'Although he practised every day, he didn’t win.',
          [
            'Although he practised every day, he won easily.',
            'Although he was the best, he won.',
            'Although he never practised, he lost.',
          ],
          'Although cần kết quả trái với mong đợi: tập mỗi ngày mà không thắng. Tập nhiều rồi thắng, giỏi nhất rồi thắng, hay không tập rồi thua đều là kết quả dễ đoán.',
        ),
        ask(
          'Vì sao câu “In spite of she was ill, she came” sai?',
          'Vì sau in spite of không đặt cả câu.',
          ['Vì in spite không có of.', 'Vì thiếu but trước she came.', 'Vì phải dùng because thay thế.'],
          'In spite of cần danh từ hoặc V-ing: in spite of being ill. Muốn giữ she was ill thì đổi sang although. Of là phần bắt buộc của cụm, và but không dùng kèm.',
        ),
      ],
      tip: 'Although + câu, despite + danh từ hoặc V-ing. Có although thì bỏ but.',
    },
    {
      id: 'purpose-result',
      title: 'Mục đích và kết quả',
      english: 'Clauses of purpose, result',
      goal: 'Bạn dùng so that để nói mục đích và so... that, such... that để nói kết quả.',
      cards: [
        {
          title: 'So that: để mà',
          text: `Bạn đã biết <b>to V</b> chỉ mục đích. Khi hai vế có <b>chủ ngữ khác nhau</b>, dùng <b>so that</b>.
= S + V + so that + S + can/could/will/would + V
> I’ll write it down so that you can remember it. | Tôi sẽ ghi lại để bạn nhớ được.
> She spoke slowly so that we could understand. | Cô ấy nói chậm để chúng tôi hiểu được.
! She spoke slowly to we understand. | Sau to không có chủ ngữ.
- Hiện tại, tương lai: can, will. Quá khứ: could, would.`,
          check: ask(
            'I turned on the light so that she ___ read.',
            'could',
            ['can to', 'to', 'could to'],
            'Turned ở quá khứ nên sau so that dùng could, theo sau là động từ nguyên dạng read. Could không đi với to. So that phải mở đầu một vế có chủ ngữ và động từ, không phải to V.',
          ),
        },
        {
          title: 'Để không: so that ... not',
          text: `Muốn nói “để khỏi, để không”:
= so that + S + won’t/wouldn’t/can’t/couldn’t + V
= in order not to V / so as not to V
> I left early so that I wouldn’t be late. | Tôi đi sớm để khỏi muộn.
> I left early in order not to be late. | Tôi đi sớm để khỏi muộn.
! I left early to not late. | Thiếu be và không tự nhiên. Sửa: so as not to be late.
- <b>In order that</b> giống so that nhưng trang trọng hơn.`,
          check: ask(
            'She closed the door quietly so as ___ the baby.',
            'not to wake',
            ['not wake', 'to not waking', 'don’t wake'],
            'Mẫu “để không” là so as not to V: not đứng trước to, rồi động từ nguyên dạng wake. Bỏ to thì mẫu gãy. Don’t chỉ dùng với chủ ngữ hoặc trong mệnh lệnh.',
          ),
        },
        {
          title: 'So ... that: quá đến nỗi',
          text: `Nêu mức độ và <b>kết quả</b> của nó.
= so + tính từ/trạng từ + that + S + V
> It was so cold that we went home. | Trời lạnh đến nỗi chúng tôi về nhà.
> He ran so fast that nobody could catch him. | Anh ấy chạy nhanh đến nỗi không ai bắt kịp.
! It was very cold that we went home. | Very không đi với that.
- So cũng đi với <b>many, much, few, little</b>: so many people that we couldn’t move.`,
          check: ask(
            'The soup was ___ hot that I couldn’t eat it.',
            'so',
            ['very', 'too', 'such'],
            'Sau hot có that và kết quả, nên dùng so + tính từ + that. Very và too không ghép với that để nêu kết quả. Such phải đi với danh từ, ví dụ such hot soup.',
          ),
        },
        {
          title: 'Such ... that',
          text: `Có <b>danh từ</b> thì dùng such.
= such + a/an + tính từ + danh từ + that
= such + tính từ + danh từ số nhiều/không đếm được + that
> It was such a good film that I saw it twice. | Phim hay đến nỗi tôi xem hai lần.
> It was such bad weather that we stayed in. | Thời tiết xấu đến nỗi chúng tôi ở nhà.
! It was so good film that... | Có danh từ film nên cần such a.
- Ngoại lệ: <b>so many, so much</b> + danh từ.`,
          check: ask(
            'It was ___ that we didn’t want to leave.',
            'such a lovely party',
            ['so a lovely party', 'so lovely party', 'such lovely party'],
            'Có danh từ party đếm được số ít nên cần such + a + tính từ + danh từ. So chỉ đứng trước tính từ không kèm danh từ như vậy. “Such lovely party” thiếu mạo từ a.',
          ),
        },
        {
          title: 'Mục đích hay kết quả?',
          text: `Đừng lẫn <b>so that</b> (để) với <b>so ... that</b> (đến nỗi) và <b>so</b> (nên).
# Mẫu | Nghĩa
# so that + S + can/could | để (mục đích)
# so + tính từ + that | đến nỗi (kết quả)
# , so + S + V | nên (kết quả)
> I ran so that I could catch the bus. | Tôi chạy để bắt kịp xe.
> I was so late that I missed the bus. | Tôi muộn đến nỗi lỡ xe.
> I was late, so I missed the bus. | Tôi muộn nên lỡ xe.`,
          check: ask(
            'Câu nào nói về MỤC ĐÍCH?',
            'He saved money so that he could travel.',
            [
              'He had so much money that he could travel.',
              'He had some money, so he travelled.',
              'He was so rich that he travelled a lot.',
            ],
            'So that đi liền nhau cùng could cho biết anh ấy tiết kiệm để đi du lịch. Hai câu có so + much/rich + that nêu mức độ và kết quả. Dấu phẩy + so cũng nêu kết quả.',
          ),
        },
      ],
      story: {
        title: 'Chờ pháo hoa',
        lines: [
          [
            'We arrived early <b>so that</b> we could get good seats.',
            'Chúng tôi đến sớm để có chỗ ngồi đẹp.',
          ],
          [
            'There were <b>so many</b> people <b>that</b> we couldn’t see the stage.',
            'Đông người đến nỗi chúng tôi không thấy sân khấu.',
          ],
          [
            'Tom lifted his little sister <b>so that</b> she could see.',
            'Tom nhấc em gái lên để em nhìn được.',
          ],
          [
            'It was <b>such</b> a loud show <b>that</b> she covered her ears.',
            'Buổi diễn ồn đến nỗi cô bé bịt tai lại.',
          ],
          [
            'But the lights were <b>so</b> beautiful <b>that</b> nobody wanted to go home.',
            'Nhưng ánh sáng đẹp đến nỗi không ai muốn về.',
          ],
          [
            'We walked back slowly <b>so as not to</b> wake her.',
            'Chúng tôi đi bộ về thật chậm để không làm em thức giấc.',
          ],
        ],
        checks: [
          ask(
            'Vì sao câu 3 dùng “so that she could see” mà không dùng “to see”?',
            'Vì người nhấc và người xem khác nhau.',
            ['Vì see không có dạng to V.', 'Vì câu ở thì quá khứ.', 'Vì to V không chỉ mục đích.'],
            'Tom nhấc, còn em gái xem, hai chủ ngữ khác nhau nên cần so that she could. Nói Tom lifted his sister to see thì dễ hiểu là Tom muốn xem. To V vẫn chỉ mục đích khi cùng chủ ngữ.',
          ),
          ask(
            'Vì sao câu 4 dùng such mà câu 5 dùng so?',
            'Câu 4 có danh từ show, câu 5 chỉ có tính từ.',
            [
              'Câu 4 nói điều xấu, câu 5 nói điều tốt.',
              'Câu 4 có she, câu 5 có nobody.',
              'Câu 4 là số ít, câu 5 là số nhiều.',
            ],
            'Such đi với cụm có danh từ: such a loud show. So đi với tính từ đứng một mình: so beautiful. Khen hay chê không quan trọng. Danh từ số nhiều vẫn dùng such, ví dụ such beautiful lights.',
          ),
        ],
      },
      practice: [
        ask(
          'Speak louder so that everyone ___ hear you.',
          'can',
          ['to', 'can to', 'could to'],
          'Câu mệnh lệnh nói về hiện tại nên sau so that dùng can + động từ nguyên dạng. Can không đi với to. So that cần một vế có động từ, nên everyone to hear cũng sai.',
        ),
        ask(
          'The box was ___ heavy that I couldn’t lift it.',
          'so',
          ['such', 'very', 'too'],
          'Sau heavy là that và kết quả, vậy cần so + tính từ + that. Such cần danh từ: such a heavy box. Too heavy đi với to V, không đi với that. Very không ghép với that.',
        ),
        ask(
          'It was ___ day that we went to the beach.',
          'such a hot',
          ['so hot', 'such hot', 'so a hot'],
          'Danh từ day đếm được số ít nên cần such a + tính từ + danh từ. So hot không đứng thẳng trước day. “Such hot” thiếu mạo từ, còn “so a” không đúng trật tự.',
        ),
        ask(
          'Câu nào đúng?',
          'I gave him my number so that he could call me.',
          [
            'I gave him my number to he could call me.',
            'I gave him my number so that he could called me.',
            'I gave him my number for he can call me.',
          ],
          'Người cho số và người gọi khác nhau nên dùng so that + he could call. Sau to không có chủ ngữ. Sau could là động từ nguyên dạng. For không mở đầu vế mục đích kiểu này.',
        ),
        ask(
          'Phần nào sai trong câu: “She was very tired that she fell asleep on the bus.”',
          'very',
          ['She was', 'that she', 'on the bus'],
          'Muốn nêu kết quả với that thì phải dùng so: so tired that she fell asleep. Very chỉ tăng mức độ, không dẫn tới that. Các phần còn lại của câu đúng.',
        ),
        ask(
          'Dịch câu: “Tôi đặt báo thức để khỏi dậy muộn.”',
          'I set an alarm so that I wouldn’t get up late.',
          [
            'I set an alarm so that I didn’t to get up late.',
            'I set an alarm for not get up late.',
            'I set an alarm so late that I got up.',
          ],
          '“Để khỏi” là so that + S + wouldn’t + V khi nói về quá khứ. Didn’t không đi với to V. Sau for không dùng động từ nguyên dạng. Câu cuối thành nghĩa “muộn đến nỗi”.',
        ),
        ask(
          'There was ___ noise that I couldn’t think.',
          'so much',
          ['such a much', 'so many', 'such much'],
          'Noise ở đây không đếm được nên dùng so much. Much và many đi với so, không đi với such, dù phía sau có danh từ. So many chỉ dùng cho danh từ số nhiều.',
        ),
        ask(
          'He wrote the address down ___ forget it.',
          'so as not to',
          ['so that not', 'so as to not to', 'not for'],
          'Forget là động từ nguyên dạng nên cần cụm kết thúc bằng to: so as not to forget. So that phải có chủ ngữ theo sau: so that he wouldn’t forget. Mẫu này chỉ có một chữ to.',
        ),
        ask(
          'Ghép: “The film was boring. We left early.”',
          'The film was so boring that we left early.',
          [
            'The film was such boring that we left early.',
            'The film was so boring we left that early.',
            'The film was boring so that we could leave early.',
          ],
          'Boring là tính từ đứng một mình nên dùng so ... that. Such cần danh từ: such a boring film. So that đi liền nhau nêu mục đích, làm câu thành “phim chán để chúng tôi về sớm”.',
        ),
        ask(
          'Viết lại với such: “The hotel was so nice that we stayed a week.”',
          'It was such a nice hotel that we stayed a week.',
          [
            'It was such nice hotel that we stayed a week.',
            'It was such a nice that we stayed a week.',
            'It was a such nice hotel that we stayed a week.',
          ],
          'Đưa danh từ hotel vào cụm: such + a + nice + hotel. Hotel đếm được số ít nên phải có a, và a đứng sau such, không đứng trước. Bỏ danh từ thì không dùng such a.',
        ),
        ask(
          'Trong “I sat at the front so that I could see better”, vế sau nói về điều gì?',
          'mục đích',
          ['kết quả bất ngờ', 'sự tương phản', 'nguyên nhân'],
          'So that đi liền nhau cùng could cho biết lý do hướng tới tương lai: ngồi trước để nhìn rõ hơn, tức là mục đích. Kết quả của mức độ thì có tính từ chen giữa so và that.',
        ),
        ask(
          'They were ___ that everyone wanted to sit with them.',
          'such funny people',
          ['so funny people', 'such a funny people', 'very funny people'],
          'People là danh từ số nhiều nên dùng such + tính từ + danh từ, không có a. So không đứng trước tính từ có kèm danh từ như vậy. Very không đi với that nêu kết quả.',
        ),
        ask(
          'Mum hid the presents so that we ___ find them.',
          'wouldn’t',
          ['won’t to', 'didn’t to', 'not'],
          'Hid ở quá khứ và mẹ muốn chúng tôi không tìm ra, nên dùng wouldn’t + động từ nguyên dạng. Won’t và didn’t không đi với to. Not không thể đứng một mình trước động từ.',
        ),
        ask(
          'Câu nào nghĩa là “Quán đông đến nỗi chúng tôi phải đứng”?',
          'The café was so full that we had to stand.',
          [
            'The café was very full that we had to stand.',
            'The café was such full that we had to stand.',
            'The café was too full that we had to stand.',
          ],
          '“Đến nỗi” là so + tính từ + that, với full nằm giữa. Such cần danh từ theo sau, còn very và too không ghép với that trong mẫu này.',
        ),
      ],
      tip: 'So that là để, so đẹp that là đẹp đến nỗi. Có danh từ thì such.',
    },
  ],
});
