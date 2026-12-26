/* D.VII: Nhấn mạnh, đảo ngữ */
defineChapter('advanced', {
  id: 'emphasis',
  title: 'Nhấn mạnh, đảo ngữ',
  blurb: 'Đảo ngữ, câu chẻ, nhấn mạnh và cách nói gọn.',
  lessons: [
    {
      id: 'negative-inversion',
      title: 'Never have I...',
      english: 'Negative inversion',
      goal: 'Bạn đảo ngữ đúng khi câu mở đầu bằng từ phủ định như never, rarely, not until.',
      cards: [
        {
          title: 'Vì sao phải đảo?',
          text: `<b>Đảo ngữ</b> là đưa trợ động từ lên trước chủ ngữ, giống câu hỏi, nhưng vẫn là câu kể. Khi muốn nhấn mạnh, tiếng Anh đưa từ <b>phủ định</b> lên đầu câu và phải đảo ngữ.
= từ phủ định + trợ động từ + S + V
> I have never seen such a big wheel. | Tôi chưa từng thấy vòng quay nào to thế.
> Never have I seen such a big wheel. | Chưa bao giờ tôi thấy vòng quay nào to thế.
! Never I have seen such a big wheel. | Chưa đảo. Sửa: Never have I seen.
- Cách nói này trang trọng, hay gặp trong văn viết.`,
          check: ask(
            'Never ___ such a beautiful garden.',
            'have I seen',
            ['I have seen', 'I saw', 'have seen I'],
            'Never đứng đầu câu nên trợ động từ have lên trước chủ ngữ I, còn V3 seen ở sau. “I have seen” và “I saw” giữ trật tự câu kể. “Have seen I” đưa cả V3 lên trước chủ ngữ là sai.',
          ),
        },
        {
          title: 'Chọn trợ động từ nào?',
          text: `Lấy trợ động từ có sẵn trong câu. Không có thì mượn do, does, did và trả động từ về dạng gốc.
# Câu thường | Đảo ngữ
# He is rarely late. | Rarely is he late.
# I can never relax. | Never can I relax.
# She seldom eats out. | Seldom does she eat out.
# We never knew. | Never did we know.
- Rarely, seldom: hiếm khi. Little: hầu như không.
> Little did I know. | Tôi đâu có ngờ.
! Seldom does she eats out. | Đã có does thì bỏ -s.`,
          check: ask(
            'Rarely ___ meat. He prefers fish.',
            'does he eat',
            ['he eats', 'does he eats', 'eats he'],
            'Eats ở hiện tại đơn, không có trợ động từ sẵn, nên mượn does và đảo lên trước he, động từ về dạng gốc eat. Giữ -s sau does là thừa. Động từ thường không tự nhảy lên trước chủ ngữ.',
          ),
        },
        {
          title: 'Vừa mới... thì',
          text: `Hai mẫu nói hai việc xảy ra sát nhau trong quá khứ:
= Hardly / Scarcely + had + S + V3 + when + S + V2
= No sooner + had + S + V3 + than + S + V2
> Hardly had we sat down when the show began. | Chúng tôi vừa ngồi xuống thì buổi diễn bắt đầu.
> No sooner had we sat down than it began. | Chúng tôi vừa ngồi xuống thì nó bắt đầu.
! No sooner had we sat down when... | No sooner có dạng so sánh, nên đi với than.`,
          check: ask(
            'No sooner had I closed the door ___ the phone rang.',
            'than',
            ['when', 'then', 'that'],
            'No sooner chứa dạng so sánh hơn sooner, nên đi với than. When là bạn của hardly và scarcely. Then nghĩa là “sau đó”, chỉ giống than về âm.',
          ),
        },
        {
          title: 'Only và not until',
          text: `Khi <b>only + thời gian, cách thức</b> hoặc <b>not until</b> đứng đầu, đảo ngữ ở <b>vế chính</b>, không đảo ở vế ngay sau nó.
= Only when / Not until + S + V + trợ động từ + S + V
> Only when I got home did I see the message. | Chỉ khi về nhà tôi mới thấy tin nhắn.
> Not until ten did he call. | Mãi đến mười giờ anh ấy mới gọi.
! Only when did I get home I saw it. | Đảo sai vế.
- Only + chủ ngữ thì không đảo: Only Lan knows.`,
          check: ask(
            'Not until I read the letter ___ the truth.',
            'did I understand',
            ['I understood', 'did I understood', 'understood I'],
            'Vế “I read the letter” đi liền not until nên giữ nguyên, vế chính mới đảo: did I understand. Sau did là động từ gốc nên understood sai. Để “I understood” là quên đảo ngữ.',
          ),
        },
        {
          title: 'Các cụm phủ định khác',
          text: `Những cụm này đứng đầu câu cũng kéo theo đảo ngữ:
- <b>Not only... but also</b>: không chỉ... mà còn
- <b>Under no circumstances, on no account</b>: tuyệt đối không
- <b>At no time, nowhere</b>: không lúc nào, không nơi nào
> Under no circumstances should you open this door. | Tuyệt đối không được mở cửa này.
Không thêm not nữa vì cụm đã phủ định.
! Under no circumstances you should not open it. | Bỏ not và đảo: should you open it.`,
          check: ask(
            'Under no circumstances ___ the machine alone.',
            'must children use',
            ['children must use', 'mustn’t children use', 'must use children'],
            'Cụm under no circumstances ở đầu câu đã phủ định, nên must lên trước children và không thêm not. “Children must use” chưa đảo. “Must use children” đưa cả động từ chính lên, thành trẻ em bị dùng.',
          ),
        },
      ],
      story: {
        title: 'Buổi diễn cuối cùng',
        lines: [
          ['<b>Never had the park been</b> so full.', 'Chưa bao giờ công viên đông đến thế.'],
          [
            '<b>Hardly had we found</b> our seats when the lights went out.',
            'Bọn mình vừa tìm được chỗ thì đèn tắt.',
          ],
          [
            '<b>Not only did the dancers fly</b> through the air, but they also sang.',
            'Các vũ công không chỉ bay lượn mà còn hát.',
          ],
          [
            '<b>Little did we know</b> that one of them was our teacher!',
            'Bọn mình đâu có ngờ một người trong đó là cô giáo!',
          ],
          [
            '<b>Only after</b> the show <b>did she tell</b> us her secret.',
            'Mãi sau buổi diễn cô mới kể bí mật cho bọn mình.',
          ],
        ],
        checks: [
          ask(
            'Vì sao câu đầu viết “Never had the park been” chứ không viết “Never the park had been”?',
            'Vì never đứng đầu câu nên had phải lên trước chủ ngữ.',
            ['Vì câu này là một câu hỏi.', 'Vì had là động từ chính của câu.', 'Vì the park là tân ngữ.'],
            'Từ phủ định never mở đầu câu, kéo trợ động từ had lên trước chủ ngữ the park. Đây vẫn là câu kể có dấu chấm. Nếu để never ở giữa, câu là “The park had never been so full”.',
          ),
          ask(
            'Nếu bắt đầu bằng “She told us her secret”, câu cuối viết thế nào cho đúng?',
            'She told us her secret only after the show.',
            [
              'She did tell she us her secret only after the show.',
              'She told us did her secret only after the show.',
              'Did she told us her secret only after the show.',
            ],
            'Khi only after không còn đứng đầu, câu trở về trật tự thường: chủ ngữ, động từ, tân ngữ. Không cần did nữa nên động từ chia quá khứ là told.',
          ),
        ],
      },
      practice: [
        ask(
          'Never ___ so happy as I am today.',
          'have I been',
          ['I have been', 'I am been', 'have been I'],
          'Never ở đầu câu đòi đảo ngữ: trợ động từ have, rồi chủ ngữ I, rồi V3 been. “I have been” là trật tự thường. Đưa cả have been lên trước I cũng sai.',
        ),
        ask(
          'Câu nào đúng?',
          'Seldom does she complain.',
          ['Seldom she complains.', 'Seldom does she complains.', 'Seldom complains she.'],
          'Seldom mang nghĩa phủ định nên đứng đầu câu phải đảo ngữ, mượn does và động từ về dạng gốc: does she complain. Giữ -s sau does là thừa, không mượn does là chưa đảo.',
        ),
        ask(
          'Hardly had the film started ___ the baby began to cry.',
          'when',
          ['than', 'then', 'that'],
          'Cặp cố định là hardly... when: vừa mới... thì. Than đi với no sooner. Then là “sau đó”, còn that không nối được hai việc xảy ra sát nhau.',
        ),
        ask(
          'Viết lại bằng never: “I had never felt so afraid.”',
          'Never had I felt so afraid.',
          ['Never I had felt so afraid.', 'Never did I felt so afraid.', 'Never had felt I so afraid.'],
          'Câu gốc đã có trợ động từ had, chỉ cần đưa had lên trước I và giữ V3 felt. Did đi với động từ gốc nên “did I felt” sai. “Had felt I” đưa cả V3 lên trước chủ ngữ.',
        ),
        ask(
          'Only when the rain stopped ___ outside.',
          'did we go',
          ['we went', 'did we went', 'went we'],
          'Only when đứng đầu nên vế chính phải đảo ngữ: did we go. Vế “the rain stopped” giữ trật tự thường. Sau did là động từ gốc, vì vậy went không dùng được ở đây.',
        ),
        ask(
          'Phần nào sai trong câu: “Rarely he goes to bed before midnight.”',
          'he goes',
          ['Rarely', 'to bed', 'before midnight'],
          'Rarely đứng đầu câu nên cần đảo ngữ: Rarely does he go to bed. Nếu muốn giữ “he goes”, hãy đặt rarely vào giữa: He rarely goes. Các phần còn lại đúng.',
        ),
        ask(
          'Not only ___ late, but he also forgot the tickets.',
          'was he',
          ['he was', 'did he', 'he did'],
          'Late là tính từ nên câu dùng be: He was late. Not only đứng đầu nên was lên trước he. “He was” chưa đảo, còn did không đi với tính từ late.',
        ),
        ask(
          'Dịch: “Chúng tôi vừa đến thì trời bắt đầu mưa.”',
          'No sooner had we arrived than it started to rain.',
          [
            'No sooner had we arrived when it started to rain.',
            'No sooner we had arrived than it started to rain.',
            'No sooner did we arrived than it started to rain.',
          ],
          'Khung là no sooner + had + S + V3 + than. When thuộc về hardly. “We had arrived” chưa đảo ngữ, còn “did we arrived” để động từ có -ed sau did.',
        ),
        ask(
          'Under no circumstances ___ your password to anyone.',
          'should you give',
          ['you should give', 'you shouldn’t give', 'should give you'],
          'Cụm phủ định đứng đầu nên should lên trước you. Thêm n’t là phủ định hai lần. “Should give you” đưa cả động từ chính lên trước chủ ngữ, làm you thành tân ngữ.',
        ),
        ask(
          'Câu nào KHÔNG cần đảo ngữ?',
          'Only Minh knows the way.',
          ['Never have I met him.', 'Only then did I understand.', 'Nowhere could we find a taxi.'],
          'Only bổ nghĩa thẳng cho chủ ngữ Minh nên trật tự giữ nguyên. Only then là only + thời gian, never và nowhere là từ phủ định đứng đầu, nên cả ba câu kia phải đảo.',
        ),
        ask(
          'Little ___ that his friends were planning a party.',
          'did he know',
          ['he knew', 'did he knew', 'knew he'],
          'Little ở đầu câu có nghĩa “hầu như không”, kéo theo đảo ngữ. Know ở quá khứ mượn did và trở về dạng gốc: did he know. “He knew” chưa đảo, “did he knew” chia quá khứ hai lần.',
        ),
        ask(
          'Viết lại bằng not until: “I didn’t meet Anna until 2020.”',
          'Not until 2020 did I meet Anna.',
          [
            'Not until 2020 I met Anna.',
            'Not until 2020 didn’t I meet Anna.',
            'Not until 2020 did I met Anna.',
          ],
          'Not đã chuyển lên đầu cùng until, nên vế chính đảo ngữ ở dạng khẳng định: did I meet. Thêm didn’t là phủ định hai lần, “did I met” sai dạng động từ sau did.',
        ),
        ask(
          'Nowhere ___ better coffee than in this little shop.',
          'can you find',
          ['you can find', 'you find', 'can find you'],
          'Nowhere là từ phủ định chỉ nơi chốn, đứng đầu câu thì can phải lên trước you. “You can find” và “you find” giữ trật tự thường. “Can find you” biến you thành tân ngữ.',
        ),
        ask(
          'Đưa câu “Never have I eaten here” về trật tự thường.',
          'I have never eaten here.',
          ['I never have eaten not here.', 'I haven’t never eaten here.', 'Have I never eaten here.'],
          'Trong trật tự thường, never đứng giữa have và V3: have never eaten. “Haven’t never” là phủ định hai lần. Để have trước I mà không có từ phủ định ở đầu câu thì thành câu hỏi.',
        ),
      ],
      tip: 'Từ phủ định đứng đầu câu: đảo như câu hỏi.',
    },
    {
      id: 'conditional-inversion',
      title: 'Had I known, Should you',
      english: 'Inverted conditionals',
      goal: 'Bạn bỏ if và đảo ngữ đúng trong ba loại câu điều kiện.',
      cards: [
        {
          title: 'Bỏ if, đưa từ khác lên thay',
          text: `Trong văn trang trọng, có thể <b>bỏ if</b> và đưa <b>should, were</b> hoặc <b>had</b> lên trước chủ ngữ. Nghĩa không đổi.
# Có if | Đảo ngữ
# If you should need help | Should you need help
# If I were rich | Were I rich
# If I had known | Had I known
> Had I known, I would have come. | Nếu tôi biết thì tôi đã đến.
! If had I known, I would have come. | Đã đảo thì bỏ if.
- Vế chính giữ nguyên, không đảo.`,
          check: ask(
            '___, I would have helped you.',
            'Had I known',
            ['If had I known', 'Had known I', 'I had known'],
            'Bỏ if thì đưa had lên trước chủ ngữ, V3 ở sau: Had I known. Còn if mà vẫn đảo là thừa. “Had known I” đưa cả V3 lên trước. “I had known” không có dấu hiệu điều kiện nào.',
          ),
        },
        {
          title: 'Loại 1: Should',
          text: `<b>Should</b> ở đây không có nghĩa “nên”, mà là “nếu lỡ, nếu có”. Hay gặp trong thư công việc và thông báo.
= Should + S + V gốc, câu mệnh lệnh / will + V
> Should you have any questions, please call us. | Nếu có câu hỏi, xin gọi cho chúng tôi.
> Should it rain, we will move inside. | Nếu trời mưa, chúng tôi sẽ vào trong.
! Should it rains, we will move inside. | Sau should là động từ gốc: rain.`,
          check: ask(
            'Should the train ___ late, please wait in the café.',
            'be',
            ['is', 'will be', 'being'],
            'Should đã đứng trước chủ ngữ the train, nên động từ theo sau ở dạng gốc: be. Is là dạng chia của câu có if: If the train is late. Will be và being không đứng sau should.',
          ),
        },
        {
          title: 'Loại 2: Were',
          text: `Điều trái hiện tại, dùng <b>were</b> cho mọi chủ ngữ.
= Were + S + (danh từ, tính từ), S + would + V
= Were + S + to V, S + would + V
> Were I younger, I would travel more. | Nếu trẻ hơn, tôi sẽ đi nhiều hơn.
> Were they to offer me the job, I would take it. | Nếu họ mời tôi làm, tôi sẽ nhận.
Động từ thường phải đổi sang <b>were... to V</b>.
! Did I have a car, I would drive. | Sửa: Were I to have a car, hoặc If I had a car.`,
          check: ask(
            'Were I ___ the lottery, I would buy a house.',
            'to win',
            ['win', 'won', 'winning'],
            'Win là động từ thường, nên khi đảo ngữ loại 2 phải dùng were + S + to V: Were I to win. Won chỉ đúng khi còn if: If I won. Win và winning không nối được với were theo khung này.',
          ),
        },
        {
          title: 'Loại 3: Had',
          text: `Điều trái quá khứ, đưa <b>had</b> lên đầu.
= Had + S + V3, S + would have + V3
> Had we left earlier, we would have caught the bus. | Nếu đi sớm hơn thì chúng tôi đã kịp xe.
Kết quả ở hiện tại (loại hỗn hợp): would + V.
> Had I slept more, I would feel better now. | Nếu tôi ngủ nhiều hơn thì giờ đã thấy khỏe.
! Had we leave earlier... | Sau chủ ngữ phải là V3: left.
! Would we had left earlier... | Đảo had, không đảo would.`,
          check: ask(
            'Had she ___ the instructions, she wouldn’t have broken it.',
            'read',
            ['reads', 'reading', 'to read'],
            'Đây là loại 3 đảo ngữ: had + S + V3, và V3 của read viết giống dạng gốc. Reads là hiện tại, reading và to read không ghép với had để tạo quá khứ hoàn thành.',
          ),
        },
        {
          title: 'Phủ định và lưu ý',
          text: `Khi phủ định, <b>not</b> đứng <b>sau</b> chủ ngữ, không viết tắt vào từ đảo.
= Had / Were / Should + S + not + ...
> Had it not rained, we would have gone out. | Nếu trời không mưa thì chúng tôi đã đi chơi.
! Hadn’t it rained, we would have gone out. | Tách not ra: Had it not rained.
Cụm cố định: <b>Were it not for</b> (hiện tại), <b>Had it not been for</b> (quá khứ) + danh từ: nếu không có.
> Had it not been for you, I would have failed. | Nếu không có bạn, tôi đã thất bại.`,
          check: ask(
            'Đảo ngữ câu: “If he hadn’t called, we would have worried.”',
            'Had he not called, we would have worried.',
            [
              'Hadn’t he called, we would have worried.',
              'Had not he called, we would have worried.',
              'If had he not called, we would have worried.',
            ],
            'Had lên trước chủ ngữ, not ở lại sau chủ ngữ: Had he not called. Không gộp thành hadn’t ở đầu, cũng không kéo not lên cùng had. Đã đảo ngữ thì phải bỏ if.',
          ),
        },
      ],
      story: {
        title: 'Thông báo và lá thư',
        lines: [
          [
            '<b>Should you lose</b> your ticket, please go to the front gate.',
            'Nếu quý khách làm mất vé, xin đến cổng chính.',
          ],
          [
            '<b>Should it rain</b>, the night show will be inside.',
            'Nếu trời mưa, buổi diễn đêm sẽ ở trong nhà.',
          ],
          [
            'Dear Sir, <b>had I known</b> about the rain, I would have brought a coat.',
            'Thưa ông, nếu biết trời mưa thì tôi đã mang áo khoác.',
          ],
          [
            '<b>Were I</b> the manager, I would sell umbrellas at the gate.',
            'Nếu là quản lý, tôi sẽ bán ô ở cổng.',
          ],
          [
            '<b>Had it not been for</b> your kind staff, my children would have got wet.',
            'Nếu không có nhân viên tốt bụng của ông thì các con tôi đã bị ướt.',
          ],
        ],
        checks: [
          ask(
            '“Should you lose your ticket” có nghĩa gì?',
            'Nếu quý khách lỡ làm mất vé',
            ['Quý khách nên làm mất vé', 'Quý khách có nên bỏ vé không', 'Quý khách đáng lẽ đã mất vé'],
            'Should đứng đầu trước chủ ngữ và có vế chính theo sau là cách bỏ if, nghĩa là “nếu lỡ”. Nó không phải lời khuyên và cũng không phải câu hỏi vì câu kết thúc bằng một lời hướng dẫn.',
          ),
          ask(
            'Viết lại “had I known about the rain” bằng if, câu nào đúng?',
            'If I had known about the rain',
            [
              'If had I known about the rain',
              'If I knew about the rain now',
              'If I would have known about the rain',
            ],
            'Thêm if thì trở về trật tự thường: chủ ngữ I, rồi had known. Còn đảo ngữ sau if là sai. Knew nói về hiện tại, và văn viết chuẩn không dùng would have ngay sau if.',
          ),
        ],
      },
      practice: [
        ask(
          '___ you need more information, please send us an email.',
          'Should',
          ['Would', 'Had', 'Were'],
          'Sau chủ ngữ là động từ gốc need và vế chính là lời đề nghị, nên đây là loại 1 đảo ngữ với should. Had cần V3, were cần to V hoặc tính từ. Would không thay cho if.',
        ),
        ask(
          '___ I you, I would say sorry.',
          'Were',
          ['Am', 'Had', 'Should'],
          'Câu gốc là If I were you, bỏ if thì were lên đầu. Am không diễn tả điều trái sự thật. Had cần V3 và should cần động từ gốc ở sau chủ ngữ, mà ở đây chỉ có you.',
        ),
        ask(
          '___ they arrived on time, they would have seen the show.',
          'Had',
          ['Have', 'Should', 'Were'],
          'Would have seen cho biết loại 3, và arrived là V3, nên had lên đầu. Should đi với động từ gốc, were cần to V. Have không dùng cho điều trái quá khứ.',
        ),
        ask(
          'Câu nào đúng?',
          'Had I seen you, I would have said hello.',
          [
            'If had I seen you, I would have said hello.',
            'Had I saw you, I would have said hello.',
            'Had seen I you, I would have said hello.',
          ],
          'Đảo ngữ loại 3 là had + S + V3, không còn if. V3 của see là seen, saw là quá khứ đơn. Chỉ had lên trước, seen vẫn đứng sau chủ ngữ.',
        ),
        ask(
          'Bỏ if: “If you should see Tom, tell him to call me.”',
          'Should you see Tom, tell him to call me.',
          [
            'Should you saw Tom, tell him to call me.',
            'You should see Tom, tell him to call me.',
            'Should see you Tom, tell him to call me.',
          ],
          'Đưa should lên trước you, động từ see giữ dạng gốc. “You should see Tom” không đảo nên thành lời khuyên “bạn nên gặp Tom”, và hai câu bị nối chỉ bằng dấu phẩy.',
        ),
        ask(
          'Were she ___ now, she would miss the best part.',
          'to leave',
          ['leave', 'left', 'leaves'],
          'Leave là động từ thường nên đảo ngữ loại 2 cần were + S + to V. Left chỉ dùng khi còn if: If she left now. Leave và leaves không ghép được với were.',
        ),
        ask(
          'Phần nào sai trong câu: “Hadn’t we missed the bus, we would have been on time.”',
          'Hadn’t we',
          ['missed', 'would have been', 'on time'],
          'Khi đảo ngữ điều kiện, not không gộp vào had mà đứng sau chủ ngữ: Had we not missed the bus. Vế chính would have been đúng khung loại 3.',
        ),
        ask(
          'Dịch: “Nếu không có bạn thì tôi đã bị lạc.”',
          'Had it not been for you, I would have got lost.',
          [
            'Had not it been for you, I would have got lost.',
            'Had it not been you, I would have get lost.',
            'Had it not for you, I would have got lost.',
          ],
          'Cụm cố định là had it not been for + danh từ hoặc đại từ. Not đứng sau it, been và for đều không được bỏ. Sau would have là V3, nên “have get” cũng sai.',
        ),
        ask(
          'Were the ticket cheaper, I ___ it.',
          'would buy',
          ['will buy', 'would have buy', 'bought'],
          'Were ở đầu báo loại 2, điều trái hiện tại, nên vế chính là would + động từ gốc. Will thuộc loại 1. “Would have buy” sai dạng V3, bought không có would nên không nêu được kết quả giả định.',
        ),
        ask(
          '“Had Minh studied, he would have passed.” Sự thật là gì?',
          'Minh đã không học và không đỗ.',
          ['Minh đã học và đã đỗ.', 'Minh đã học nhưng không đỗ.', 'Minh không học nhưng vẫn đỗ.'],
          'Had Minh studied bằng với If Minh had studied, loại 3, nên cả hai vế đều ngược với chuyện đã xảy ra. Had ở đầu câu không có nghĩa là Minh đã học thật.',
        ),
        ask(
          'Should Lan ___ before I get back, give her this letter.',
          'arrive',
          ['arrives', 'arrived', 'to arrive'],
          'Should đã lên trước chủ ngữ Lan nên động từ giữ dạng gốc: arrive. Arrives là cách chia khi còn if: If Lan arrives. Arrived và to arrive không đi sau should.',
        ),
        ask(
          'Câu nào cùng nghĩa với “If I had more time, I would learn the piano”?',
          'Were I to have more time, I would learn the piano.',
          [
            'Had I had more time, I would have learned the piano.',
            'Should I had more time, I would learn the piano.',
            'Were I have more time, I would learn the piano.',
          ],
          'Câu gốc là loại 2, nói về hiện tại, nên đảo thành Were I to have. Had I had... would have learned là loại 3, nói về quá khứ. Sau should là động từ gốc, còn sau were I phải có to.',
        ),
        ask(
          'Had I eaten breakfast, I ___ so hungry now.',
          'wouldn’t be',
          ['won’t be', 'wouldn’t been', 'am not'],
          'Vế đầu trái quá khứ, còn now cho biết kết quả ở hiện tại, nên dùng would not + động từ gốc. Won’t và am not không nêu kết quả giả định. “Wouldn’t been” thiếu have và cũng lệch với now.',
        ),
        ask(
          'Vì sao “Had I a problem, I would call you” khó dùng, và nên nói “If I had a problem”?',
          'Vì had ở đây là động từ chính “có”, không phải trợ động từ.',
          ['Vì had chỉ dùng cho tương lai.', 'Vì vế chính có would.', 'Vì problem là danh từ đếm được.'],
          'Đảo ngữ hiện đại đưa trợ động từ lên trước. Khi had nghĩa là “có”, cách đảo thẳng nghe rất cổ, nên người ta giữ if hoặc nói “Were I to have a problem”.',
        ),
      ],
      tip: 'Bỏ if thì đưa should, were hoặc had lên đầu.',
    },
    {
      id: 'cleft-sentences',
      title: 'Câu chẻ: It was... that',
      english: 'Cleft sentences',
      goal: 'Bạn nhấn mạnh đúng một phần của câu bằng It is... that và What... is.',
      cards: [
        {
          title: 'Chẻ câu để nhấn mạnh',
          text: `<b>Câu chẻ</b> tách một câu thành hai phần để làm nổi một thông tin, giống “chính... là” trong tiếng Việt.
= It + is / was + phần nhấn mạnh + that / who + phần còn lại
> Tom broke the window. | Tom làm vỡ cửa sổ.
> It was Tom who broke the window. | Chính Tom làm vỡ cửa sổ.
! Was Tom who broke the window. | Thiếu it. Câu tiếng Anh cần chủ ngữ.
- Dùng khi muốn đính chính: không phải người khác, mà là Tom.`,
          check: ask(
            '___ who paid for dinner, not Minh.',
            'It was Lan',
            ['Was Lan', 'Lan it was', 'There was Lan'],
            'Câu chẻ mở đầu bằng it + be, rồi mới đến phần cần nhấn mạnh: It was Lan. Bỏ it là dịch theo “chính là Lan” của tiếng Việt. There was dùng để nói có cái gì tồn tại.',
          ),
        },
        {
          title: 'Nhấn phần nào cũng được',
          text: `Từ câu: Mai met Nam at the park on Sunday.
# Nhấn vào | Câu chẻ
# Mai (người làm) | It was Mai who met Nam.
# Nam (tân ngữ) | It was Nam that Mai met.
# nơi chốn | It was at the park that Mai met Nam.
# thời gian | It was on Sunday that Mai met Nam.
- Người: who hoặc that. Vật, thời gian, nơi chốn có giới từ: <b>that</b>.
! It was on Sunday which Mai met Nam. | Sau cụm thời gian dùng that.`,
          check: ask(
            'It was in this café ___ we first met.',
            'that',
            ['which', 'who', 'what'],
            'Phần nhấn mạnh là cụm giới từ chỉ nơi chốn in this café, nên nối bằng that. Which không theo sau cụm có giới từ trong câu chẻ. Who chỉ người, còn what không làm từ nối ở đây.',
          ),
        },
        {
          title: 'Chia động từ, thì và phủ định',
          text: `- <b>Be</b> sau it luôn số ít: is hoặc was, theo thì của câu.
- Động từ sau who / that chia theo <b>phần được nhấn mạnh</b>.
> It is my parents who help me. | Chính bố mẹ giúp tôi.
> It isn’t the price that worries me. | Không phải giá cả làm tôi lo.
> Was it you who called? | Có phải bạn đã gọi không?
! It are my parents who help me. | It luôn đi với is, was.
! It is my parents who helps me. | Parents số nhiều: help.`,
          check: ask(
            'It is the children who ___ the most noise.',
            'make',
            ['makes', 'is making', 'making'],
            'Động từ sau who chia theo phần được nhấn mạnh the children, số nhiều, nên là make. Makes và is making chia theo it, đó là chỗ dễ nhầm. Making một mình thiếu trợ động từ.',
          ),
        },
        {
          title: 'Câu chẻ với What',
          text: `<b>What</b> nghĩa là “điều mà”. Cách này đẩy phần quan trọng về <b>cuối</b> câu.
= What + S + V + is / was + phần nhấn mạnh
> I need a holiday. | Tôi cần một kỳ nghỉ.
> What I need is a holiday. | Cái tôi cần là một kỳ nghỉ.
Nhấn vào hành động: What S do/did is/was (to) V.
> What he did was call the police. | Việc anh ấy làm là gọi cảnh sát.
! That I need is a holiday. | Mở đầu bằng What.`,
          check: ask(
            '___ I like about this place is the food.',
            'What',
            ['That', 'Which', 'It'],
            'Điều mà tôi thích là What I like, cả cụm làm chủ ngữ của is. That không có nghĩa “điều mà” ở vị trí này. Which chỉ dùng khi hỏi hoặc khi có danh từ đứng trước. It không mở được mệnh đề.',
          ),
        },
        {
          title: 'All, the thing, the reason',
          text: `Các cụm cùng kiểu với what:
- <b>All</b> + S + V + is: tất cả những gì, chỉ... thôi
- <b>The thing / place / person</b> + mệnh đề + is
- <b>The reason</b> (why) + mệnh đề + is that
> All I want is some sleep. | Tôi chỉ muốn ngủ một chút.
> The reason I called is that I miss you. | Lý do tôi gọi là vì tôi nhớ bạn.
Phân biệt với it làm chủ ngữ thật:
> It is a book that I like. | Nó là cuốn sách tôi thích. (câu thường)
! All what I want is sleep. | Sau all không dùng what.`,
          check: ask(
            '___ I want for my birthday is a day off.',
            'All',
            ['All what', 'It', 'All which'],
            'All + chủ ngữ + động từ nghĩa là “tất cả những gì”. Sau all không thêm what hay which, đó là lỗi dịch từng chữ “tất cả cái mà”. It không mở được mệnh đề làm chủ ngữ.',
          ),
        },
      ],
      story: {
        title: 'Ai đã tắt đèn?',
        lines: [
          [
            'Mai: The lights went out! Was <b>it</b> Tom <b>who</b> touched the switch?',
            'Mai: Đèn tắt rồi! Có phải Tom chạm vào công tắc không?',
          ],
          [
            'Tom: No! <b>It was the wind that</b> closed the door.',
            'Tom: Không! Chính gió đã làm cửa đóng lại.',
          ],
          ['Lan: <b>What we need is</b> a torch.', 'Lan: Cái mình cần là một cái đèn pin.'],
          ['Tom: <b>All I have is</b> my phone.', 'Tom: Mình chỉ có điện thoại thôi.'],
          [
            'Mai: Look! <b>It’s the cat that</b> is sitting on the switch!',
            'Mai: Nhìn kìa! Chính con mèo đang ngồi trên công tắc!',
          ],
        ],
        checks: [
          ask(
            'Vì sao Tom nói “It was the wind that closed the door” mà không nói “The wind closed the door”?',
            'Để nhấn mạnh là gió, không phải Tom.',
            [
              'Vì the wind không làm chủ ngữ được.',
              'Vì chuyện này xảy ra trong tương lai.',
              'Vì it thay cho the door.',
            ],
            'Mai nghi Tom, nên Tom dùng câu chẻ để đính chính: chính gió chứ không phải mình. Câu thường “The wind closed the door” vẫn đúng ngữ pháp, chỉ không nhấn mạnh. It ở đây không thay cho vật nào.',
          ),
          ask(
            'Chuyển “What we need is a torch” về câu thường.',
            'We need a torch.',
            ['We need is a torch.', 'What do we need a torch?', 'It needs a torch.'],
            'Bỏ what và is, các phần còn lại ghép thành chủ ngữ we, động từ need, tân ngữ a torch. Giữ lại is thì câu có hai động từ chính. Đây là câu kể, không phải câu hỏi.',
          ),
        ],
      },
      practice: [
        ask(
          '___ Nam who found the key.',
          'It was',
          ['There was', 'He was', 'Was'],
          'Câu chẻ mở đầu bằng it was, dù phần nhấn mạnh là người. “He was” dịch theo nghĩa và lặp người. There was nói sự tồn tại. Chỉ có was thì câu kể thiếu chủ ngữ.',
        ),
        ask(
          'It was last night ___ the accident happened.',
          'that',
          ['which', 'who', 'what'],
          'Phần được nhấn mạnh là thời gian last night, nên nối bằng that. Who chỉ dùng cho người. Which và what không đi sau cụm thời gian trong câu chẻ.',
        ),
        ask(
          'Câu nào đúng?',
          'What I need is a cup of tea.',
          ['That I need is a cup of tea.', 'What do I need is a cup of tea.', 'What I need a cup of tea.'],
          'What I need là cụm “điều tôi cần”, giữ trật tự câu kể, theo sau là is. “What do I need” là trật tự câu hỏi. Thiếu is thì cụm chủ ngữ không có động từ chính.',
        ),
        ask(
          'Nhấn mạnh Anna trong câu “Anna wrote this letter.”',
          'It was Anna who wrote this letter.',
          [
            'It was this letter that Anna wrote.',
            'It is Anna who write this letter.',
            'Anna it was wrote this letter.',
          ],
          'Phần cần nhấn mạnh đứng ngay sau it was: Anna, rồi who + phần còn lại. Câu có this letter that nhấn vào lá thư. Write chưa chia quá khứ, câu cuối sai trật tự.',
        ),
        ask(
          'Theo quy tắc chuẩn: “It is you who ___ wrong, not me.”',
          'are',
          ['is', 'am', 'be'],
          'Động từ sau who chia theo phần được nhấn mạnh you, nên dùng are. Is đi theo it là lỗi hay gặp, vì it chỉ quyết định động từ đứng ngay sau nó.',
        ),
        ask(
          'Phần nào sai trong câu: “It were my friends who helped me.”',
          'were',
          ['my friends', 'who', 'helped'],
          'Trong câu chẻ, be đi với it nên luôn số ít: It was my friends who helped me. My friends số nhiều chỉ ảnh hưởng đến động từ sau who. Helped ở quá khứ giống nhau cho mọi chủ ngữ.',
        ),
        ask(
          'Dịch: “Tôi chỉ cần năm phút thôi.”',
          'All I need is five minutes.',
          ['All what I need is five minutes.', 'All I need five minutes.', 'It all I need is five minutes.'],
          'All I need là “tất cả những gì tôi cần”, theo sau là is. Sau all không có what. Bỏ is thì cụm chủ ngữ thiếu động từ chính, còn it ở đầu là thừa.',
        ),
        ask(
          'It ___ the noise that woke me up last night. It was the light.',
          'wasn’t',
          ['didn’t', 'weren’t', 'isn’t be'],
          'Phủ định của câu chẻ đặt not vào be, last night cho biết quá khứ: it wasn’t. Didn’t không đi thẳng với danh từ. Weren’t sai vì it là số ít.',
        ),
        ask(
          'Nhấn mạnh nơi chốn trong câu “We met in Hue.”',
          'It was in Hue that we met.',
          ['It was in Hue which we met.', 'It was in Hue we met there.', 'It was us that met in Hue.'],
          'In Hue đứng sau it was, rồi đến that và phần còn lại. Which không theo sau cụm giới từ trong câu chẻ. There lặp lại in Hue. Câu cuối nhấn vào us, không phải nơi chốn.',
        ),
        ask(
          'What Tom did ___ hide the present under his bed.',
          'was',
          ['is he', 'did', 'were'],
          'Cả cụm What Tom did là chủ ngữ số ít, did ở quá khứ nên dùng was, rồi đến hide. Thêm did hoặc he làm câu có hai trợ động từ hay hai chủ ngữ. Were là số nhiều.',
        ),
        ask(
          'Câu hỏi nào là câu chẻ đúng?',
          'Was it Minh who called you?',
          ['Was Minh it who called you?', 'Did it was Minh who called you?', 'Was it Minh called who you?'],
          'Đưa was lên trước it, phần nhấn mạnh Minh theo sau, rồi who + động từ. Was là be nên không mượn did. Who phải đứng ngay sau Minh và trước called.',
        ),
        ask(
          '“It was the blue bag that I bought.” Người nói nhấn mạnh điều gì?',
          'Mua chiếc túi xanh chứ không phải túi khác',
          [
            'Chính tôi mua chứ không phải người khác',
            'Mua chứ không phải mượn',
            'Mua hôm qua chứ không phải hôm nay',
          ],
          'Phần nằm giữa it was và that là phần được nhấn mạnh: the blue bag. Muốn nhấn vào người mua, câu sẽ là “It was me who bought the blue bag”.',
        ),
        ask(
          'The reason I’m late ___ my car broke down.',
          'is that',
          ['is what', 'that is', 'it is'],
          'The reason I’m late là chủ ngữ, theo sau là is that + mệnh đề. “It is” lặp chủ ngữ. “That is” đảo trật tự. What nghĩa là “điều mà”, không giới thiệu một mệnh đề đủ như my car broke down.',
        ),
        ask(
          'Chuyển thành câu chẻ với What: “I love the lights.”',
          'What I love is the lights.',
          ['What I love the lights.', 'What love I is the lights.', 'What is I love the lights.'],
          'Đặt what trước I love, thêm is rồi đến phần nhấn mạnh. Trong cụm What I love, chủ ngữ vẫn đứng trước động từ. Thiếu is hoặc đặt is ngay sau what đều phá khung câu.',
        ),
      ],
      tip: 'It was + phần nhấn mạnh + that. What I need is + phần nhấn mạnh.',
    },
    {
      id: 'emphatic-do',
      title: 'I do like it!',
      english: 'Emphatic do, fronting',
      goal: 'Bạn nhấn mạnh động từ bằng do, does, did và đưa thông tin lên đầu câu đúng cách.',
      cards: [
        {
          title: 'Do để nhấn mạnh',
          text: `Trong câu <b>khẳng định</b>, thêm do, does, did trước động từ gốc để nói “thật sự, đúng là có”. Khi nói, đọc nhấn vào do.
= S + do / does / did + V gốc
> I do like your cooking! | Tôi thật sự thích món bạn nấu!
> She does work hard. | Cô ấy làm việc chăm thật đấy.
> We did lock the door. | Chúng tôi đã khóa cửa thật mà.
! She does works hard. | Đã có does thì bỏ -s.
! We did locked the door. | Đã có did thì dùng lock.`,
          check: ask(
            'You think I didn’t call, but I ___ you!',
            'did call',
            ['did called', 'do called', 'was call'],
            'Người nói đính chính một chuyện quá khứ, nên thêm did để nhấn mạnh, và sau did là động từ gốc: did call. “Did called” chia quá khứ hai lần. Was không đi với động từ gốc.',
          ),
        },
        {
          title: 'Dùng khi nào?',
          text: `- <b>Đính chính</b>: You’re wrong. I do know him.
- <b>Tương phản</b>: He isn’t rich, but he does have a car.
- <b>Mời tha thiết</b> với câu mệnh lệnh: Do come in!
- <b>Xác nhận</b> điều đã nghi: So you did eat my cake!
> Do sit down. | Mời bạn ngồi xuống nhé.
> Do be careful! | Nhớ cẩn thận nhé!
- Chỉ dùng khi có lý do nhấn mạnh. Câu thường không cần do: I like tea.`,
          check: ask(
            'Tom doesn’t speak French, but he ___ Spanish.',
            'does speak',
            ['does speaks', 'do speak', 'is speak'],
            'But cho thấy sự tương phản nên nhấn mạnh bằng does + động từ gốc, hợp với chủ ngữ he. Speaks sau does là thừa -s. Do không chia theo he. Is không đi với động từ gốc.',
          ),
        },
        {
          title: 'Khi câu đã có trợ động từ',
          text: `Do chỉ dùng cho <b>hiện tại đơn và quá khứ đơn</b> của động từ thường. Có be, have + V3, can, will... thì chỉ cần <b>đọc nhấn</b> từ đó, viết đủ chữ.
> I <b>am</b> listening! | Tôi đang nghe mà!
> She <b>can</b> swim. | Cô ấy biết bơi thật đấy.
! I do am tired. | Sửa: I am tired. (nhấn am)
! She does can swim. | Can không đi với does.
- Muốn nhấn mạnh thêm: really, certainly.
> I really am tired. | Tôi mệt thật mà.`,
          check: ask(
            'Câu nào nhấn mạnh đúng ngữ pháp?',
            'He really can cook.',
            ['He does can cook.', 'He does cans cook.', 'He do can cook.'],
            'Can đã là trợ động từ nên không thêm do hay does. Muốn nhấn mạnh thì đọc mạnh can hoặc thêm really. Can cũng không bao giờ có -s ở vai trò này.',
          ),
        },
        {
          title: 'Đưa thông tin lên đầu',
          text: `<b>Fronting</b> là đưa tân ngữ hoặc trạng ngữ lên đầu để nhấn mạnh hoặc nối với câu trước. Chủ ngữ và động từ <b>giữ trật tự thường</b>.
> I love tea. Coffee I can’t stand. | Tôi rất thích trà. Cà phê thì tôi chịu.
> In the evening we play cards. | Buổi tối chúng tôi chơi bài.
! Coffee I can’t stand it. | Thừa it vì coffee đã là tân ngữ.
- Khác với never, rarely: phần đưa lên không mang nghĩa phủ định thì không cần đảo như câu hỏi.`,
          check: ask(
            'I like most fruit, but ___.',
            'bananas I hate',
            ['bananas I hate them', 'bananas do I hate', 'bananas hate I'],
            'Bananas là tân ngữ của hate được đưa lên đầu, còn I hate giữ trật tự thường. Thêm them là lặp tân ngữ. Bananas không mang nghĩa phủ định nên không đảo trợ động từ hay động từ.',
          ),
        },
        {
          title: 'Nơi chốn lên đầu và So... that',
          text: `Cụm <b>nơi chốn, hướng</b> ở đầu + động từ như stand, sit, come, go, be: đảo <b>cả động từ</b>, không mượn do.
= nơi chốn + V + S (danh từ)
> On the hill stood an old castle. | Trên đồi có một lâu đài cổ.
> Here comes the bus! | Xe buýt đến kìa!
Chủ ngữ là <b>đại từ</b> thì không đảo: Here it comes!
<b>So + tính từ</b> ở đầu câu: đảo ngữ.
> So tired was he that he fell asleep at once. | Anh ấy mệt đến mức ngủ ngay.
! Here comes it! | Sửa: Here it comes!`,
          check: ask(
            'Look! ___ your sister.',
            'Here comes',
            ['Here come', 'Here does come', 'Here is come'],
            'Here đứng đầu, chủ ngữ là danh từ your sister nên động từ lên trước và chia theo nó: comes. Come thiếu -s. Kiểu đảo này không mượn does, còn is không đi với động từ gốc.',
          ),
        },
      ],
      story: {
        title: 'Người lái tàu ma',
        lines: [
          ['At the end of the park <b>stands</b> an old train.', 'Cuối công viên có một đoàn tàu cũ.'],
          [
            'Nam says ghosts aren’t real, but he <b>does look</b> nervous.',
            'Nam bảo ma không có thật, nhưng trông cậu ấy lo thật.',
          ],
          ['“I <b>did hear</b> a voice!” he says.', '“Mình có nghe thấy tiếng nói thật mà!” cậu ấy nói.'],
          ['“<b>Here comes</b> the driver,” says Lan.', '“Bác lái tàu đến kìa,” Lan nói.'],
          [
            '“<b>Do sit</b> down,” the old man smiles. “<b>Loud music</b> I don’t like, but I love visitors.”',
            '“Mời các cháu ngồi,” ông cụ cười. “Nhạc to thì ông không thích, nhưng ông rất mến khách.”',
          ],
        ],
        checks: [
          ask(
            'Vì sao Nam nói “I did hear a voice” chứ không chỉ “I heard a voice”?',
            'Để khẳng định mạnh là có nghe thấy thật.',
            ['Vì hear không có dạng quá khứ.', 'Vì Nam đang đặt câu hỏi.', 'Vì sau I luôn phải có did.'],
            'Did thêm vào câu khẳng định để nhấn mạnh, như khi sợ người khác không tin. “I heard a voice” vẫn đúng, chỉ không nhấn. Heard là quá khứ của hear, và did đi trước chủ ngữ thì mới là câu hỏi.',
          ),
          ask(
            'Nếu thay the driver bằng he, câu “Here comes the driver” thành gì?',
            'Here he comes.',
            ['Here comes he.', 'Here does he come.', 'Here he come.'],
            'Khi chủ ngữ là đại từ, nó đứng trước động từ dù here ở đầu: Here he comes. Chỉ danh từ mới đứng sau động từ. Động từ vẫn chia -s theo he, và kiểu câu này không mượn does.',
          ),
        ],
      },
      practice: [
        ask(
          'I ___ like this song! Please play it again.',
          'do',
          ['does', 'am', 'did to'],
          'Nhấn mạnh ở hiện tại với chủ ngữ I thì thêm do trước động từ gốc. Does dành cho he, she, it. Am không đi với động từ gốc like, còn sau did không có to.',
        ),
        ask(
          'Câu nào đúng?',
          'She does love her job.',
          ['She does loves her job.', 'She do love her job.', 'She is love her job.'],
          'Does đã mang -s nên love giữ dạng gốc. “Does loves” chia hai lần, “do love” không hợp với she, còn is không đứng trước động từ gốc.',
        ),
        ask(
          'You’re wrong. I ___ my homework last night.',
          'did finish',
          ['did finished', 'do finish', 'was finish'],
          'Last night là quá khứ và người nói đính chính, nên dùng did + động từ gốc. “Did finished” chia quá khứ hai lần. Do finish nói về thói quen hiện tại, was finish sai cấu trúc.',
        ),
        ask(
          'Nhấn mạnh câu “He works hard” bằng does.',
          'He does work hard.',
          ['He does works hard.', 'Does he work hard.', 'He works does hard.'],
          'Does đứng giữa chủ ngữ và động từ, động từ bỏ -s: does work. Đưa does lên trước he sẽ thành câu hỏi. Does không đứng sau động từ chính.',
        ),
        ask(
          'Phần nào sai trong câu: “We did enjoyed the party, really!”',
          'enjoyed',
          ['We', 'did', 'the party'],
          'Sau did nhấn mạnh phải là động từ gốc: We did enjoy the party. Did đã cho biết quá khứ nên -ed bị thừa. Did đúng vì người nói đang khẳng định mạnh.',
        ),
        ask(
          'Khách đứng ngoài cửa. Bạn mời thật nhiệt tình. Câu nào đúng?',
          'Do come in!',
          ['Do comes in!', 'Does come in!', 'Do to come in!'],
          'Thêm do trước câu mệnh lệnh làm lời mời tha thiết hơn, theo sau là động từ gốc come. Mệnh lệnh không dùng does, không thêm -s và không có to.',
        ),
        ask(
          'Câu nào dùng do để nhấn mạnh?',
          'I do remember you.',
          ['Do you remember me?', 'I don’t remember you.', 'I do my homework at night.'],
          'Trong “I do remember”, do đứng trước động từ gốc của câu khẳng định, nghĩa là “có nhớ thật”. Ở câu hỏi và câu phủ định do chỉ là trợ động từ, còn “do my homework” là động từ chính “làm”.',
        ),
        ask(
          'I ___ tired. I really want to go home!',
          'am',
          ['do am', 'do be', 'does be'],
          'Tired là tính từ nên cần be, và be tự nhấn mạnh bằng giọng đọc, không thêm do. Do be chỉ dùng trong lời dặn mệnh lệnh như “Do be careful”.',
        ),
        ask(
          'Đưa tân ngữ lên đầu câu: “I can’t eat this soup.”',
          'This soup I can’t eat.',
          ['This soup I can’t eat it.', 'This soup can’t I eat.', 'This soup can’t eat I.'],
          'This soup lên đầu, I can’t eat giữ trật tự thường. Thêm it là lặp tân ngữ, lỗi do quen nói “món này tôi không ăn nó được”. This soup không phải từ phủ định nên không đảo ngữ.',
        ),
        ask(
          'Next to the lake ___ a small white house.',
          'stands',
          ['stand', 'does stand', 'standing'],
          'Cụm nơi chốn đứng đầu nên động từ lên trước chủ ngữ a small white house, số ít, vì vậy là stands. Stand thiếu -s vì dễ nhìn nhầm the lake. Kiểu đảo này không mượn does.',
        ),
        ask(
          'Where is the bus? Ah, ___!',
          'here it comes',
          ['here comes it', 'here it come', 'here does it come'],
          'Chủ ngữ là đại từ it nên không đảo: here it comes. Chỉ danh từ mới đứng sau động từ, như “here comes the bus”. Come thiếu -s, và kiểu câu này không dùng does.',
        ),
        ask(
          'So cold ___ that nobody went outside.',
          'was it',
          ['it was', 'did it', 'it did'],
          'So + tính từ ở đầu câu kéo theo đảo ngữ, và cold cần be: So cold was it that. “It was” giữ trật tự thường. Did không đi với tính từ cold.',
        ),
        ask(
          'Dịch: “Tôi không khỏe lắm, nhưng tôi có nấu bữa tối thật mà.”',
          'I wasn’t very well, but I did cook dinner.',
          [
            'I wasn’t very well, but I did cooked dinner.',
            'I wasn’t very well, but I was cook dinner.',
            'I wasn’t very well, but I had cook dinner.',
          ],
          '“Có... thật mà” trong quá khứ là did + động từ gốc: did cook. “Did cooked” chia hai lần. Was không đi với động từ gốc, còn had cần V3 là cooked.',
        ),
        ask(
          'Vì sao “In the morning do I drink coffee” là sai?',
          'Vì cụm thời gian thường ở đầu câu không gây đảo ngữ.',
          ['Vì drink không đi với do.', 'Vì in the morning phải đứng cuối câu.', 'Vì phải dùng does với I.'],
          'Chỉ từ phủ định hoặc only + thời gian ở đầu câu mới kéo trợ động từ lên trước chủ ngữ. In the morning là cụm bình thường nên viết: In the morning I drink coffee.',
        ),
      ],
      tip: 'Do, does, did + động từ gốc = thật sự có.',
    },
    {
      id: 'ellipsis-substitution',
      title: 'Nói gọn: so, one, do so',
      english: 'Ellipsis and substitution',
      goal: 'Bạn bỏ hoặc thay phần đã rõ để câu gọn mà vẫn đúng ngữ pháp.',
      cards: [
        {
          title: 'Bỏ bớt hay thay thế?',
          text: `Để khỏi lặp, tiếng Anh có hai cách:
- <b>Tỉnh lược</b> (ellipsis): bỏ hẳn phần đã rõ.
- <b>Thay thế</b> (substitution): dùng từ ngắn như one, so, do.
> Mai can swim, but Lan can’t. | Mai biết bơi, nhưng Lan thì không. (bỏ swim)
> I like the red bag, but she likes the blue one. | Tôi thích túi đỏ, còn cô ấy thích cái xanh. (one = bag)
! Mai can swim, but Lan not. | Tiếng Việt bỏ được động từ, tiếng Anh phải giữ trợ động từ: Lan can’t.`,
          check: ask(
            'Nam has finished his work, but Tom ___.',
            'hasn’t',
            ['not', 'doesn’t', 'don’t'],
            'Vế đầu dùng has finished nên vế sau giữ trợ động từ của thì đó: hasn’t. Chỉ có not là dịch “còn Tom thì không” từng chữ. Doesn’t và don’t thuộc hiện tại đơn, không khớp với has finished.',
          ),
        },
        {
          title: 'Giữ trợ động từ, bỏ động từ',
          text: `Vế sau chỉ cần <b>chủ ngữ + trợ động từ</b>. Hiện tại đơn và quá khứ đơn thì mượn do, does, did.
= S + trợ động từ (+ not)
> She is coming, but he isn’t. | Cô ấy đến, còn anh ấy thì không.
> I didn’t see it, but Anna did. | Tôi không thấy, nhưng Anna có thấy.
> He runs faster than I do. | Anh ấy chạy nhanh hơn tôi.
Trợ động từ ở cuối câu <b>không viết tắt</b> dạng khẳng định.
! Yes, I’m. | Sửa: Yes, I am.`,
          check: ask(
            'My brother didn’t like the film, but I ___.',
            'did',
            ['liked it did', 'do liked', 'was'],
            'Vế đầu có didn’t like nên phần đối lại dùng did, thay cho cả cụm liked the film. Was không thay cho động từ thường like. Did đã đủ nghĩa, không ghép thêm liked.',
          ),
        },
        {
          title: 'One, ones thay danh từ',
          text: `<b>One</b> thay danh từ số ít, <b>ones</b> thay số nhiều, đều là danh từ <b>đếm được</b>.
> This cup is dirty. Can I have a clean one? | Cốc này bẩn. Cho tôi cái sạch được không?
> The green apples are sweeter than the red ones. | Táo xanh ngọt hơn táo đỏ.
Danh từ không đếm được thì bỏ hẳn:
> I prefer brown rice to white. | Tôi thích gạo lứt hơn gạo trắng.
! I need a clean. | Tính từ sau a cần danh từ hoặc one.
- One = một cái bất kỳ, it = chính cái đó.`,
          check: ask(
            'These shoes are too small. Do you have any bigger ___?',
            'ones',
            ['one', 'it', 'them'],
            'Shoes là danh từ số nhiều đếm được nên thay bằng ones, đứng sau tính từ bigger. One chỉ thay danh từ số ít. It và them không đứng sau tính từ.',
          ),
        },
        {
          title: 'So và not thay cả câu',
          text: `Sau <b>think, hope, believe, guess, be afraid</b>, dùng <b>so</b> thay cho cả mệnh đề vừa nói.
= I think so. / I hope so. / I’m afraid so.
Phủ định: I <b>don’t think so</b>, nhưng I <b>hope not</b>, I’m <b>afraid not</b>.
> Is it open? I think so. | Nó mở cửa không? Tôi nghĩ là có.
! I think yes. | Dịch từng chữ. Sửa: I think so.
! I don’t hope so. | Sửa: I hope not.`,
          check: ask(
            '“Will it rain tomorrow?” “___. We’re having a picnic!”',
            'I hope not',
            ['I don’t hope so', 'I hope no', 'I hope so'],
            'Đi dã ngoại nên không muốn mưa. Với hope, phủ định là I hope not. “I don’t hope so” ghép nhầm mẫu của think. “I hope no” dịch từng chữ, còn I hope so lại là mong trời mưa.',
          ),
        },
        {
          title: 'Do so và to đứng một mình',
          text: `- <b>Do so</b> thay cho cả cụm động từ chỉ hành động, hơi trang trọng.
> He asked me to sign, and I did so. | Anh ấy bảo tôi ký và tôi đã ký.
- <b>To</b> đứng một mình thay cho to V sau want, like, hope, try, have...
> You can come if you want to. | Bạn có thể đến nếu muốn.
= want to / would like to / have to (bỏ động từ)
! “Come with us!” “I’d love.” | Phải giữ to: I’d love to.`,
          check: ask(
            '“Would you like to dance?” “Yes, I’d love ___.”',
            'to',
            ['dance', 'so', 'to do'],
            'To thay cho cả to dance, vì vậy phải giữ lại: I’d love to. Would love không đi thẳng với động từ gốc dance. So chỉ theo sau think, hope... “To do” thiếu tân ngữ nên không trọn.',
          ),
        },
      ],
      story: {
        title: 'Hai cây kem',
        lines: [
          [
            'Tom: I’d like an ice cream. Do you want <b>one</b> too?',
            'Tom: Mình muốn ăn kem. Bạn có muốn một cây không?',
          ],
          [
            'Anna: I’d love <b>to</b>, but I can’t eat milk.',
            'Anna: Mình thích lắm, nhưng mình không ăn được sữa.',
          ],
          ['Tom: Do they have any without milk?', 'Tom: Họ có loại không sữa không nhỉ?'],
          [
            'Anna: I think <b>so</b>. Look, the pink <b>ones</b> are made from fruit.',
            'Anna: Mình nghĩ là có. Nhìn kìa, mấy cây hồng làm từ trái cây.',
          ],
          [
            'Tom: Great! Nam didn’t bring any money, but I <b>did</b>.',
            'Tom: Tuyệt! Nam không mang tiền, nhưng mình có mang.',
          ],
          ['Anna: Are they expensive? I hope <b>not</b>!', 'Anna: Có đắt không? Mong là không!'],
        ],
        checks: [
          ask(
            'Trong câu cuối của Tom, did thay cho cụm nào?',
            'brought some money',
            ['brought Nam', 'didn’t bring any money', 'ate ice cream'],
            'Vế trước là “Nam didn’t bring any money”. But báo ý ngược lại nên did thay cho “đã mang tiền”. Nếu cũng không mang, Tom sẽ nói “and I didn’t either”.',
          ),
          ask(
            'Vì sao Anna nói “the pink ones” chứ không nói “the pink one”?',
            'Vì ones thay cho nhiều cây kem.',
            [
              'Vì ones thay cho danh từ không đếm được.',
              'Vì sau màu sắc luôn dùng ones.',
              'Vì Anna muốn mua cho Tom.',
            ],
            'Động từ are cho thấy Anna nói về nhiều cây kem màu hồng, nên dùng ones số nhiều. Nếu chỉ một cây, câu sẽ là “the pink one is”. Danh từ không đếm được thì không thay bằng ones.',
          ),
        ],
      },
      practice: [
        ask(
          'I can’t drive, but my sister ___.',
          'can',
          ['can’t', 'do', 'is'],
          'But báo ý ngược với can’t, nên vế sau giữ trợ động từ khẳng định can và bỏ drive. Can’t không ngược ý. Do và is không khớp với can ở vế đầu, mà do cũng không đi với my sister.',
        ),
        ask(
          'My phone is old. I want to buy a new ___.',
          'one',
          ['ones', 'it', 'phone one'],
          'One thay cho phone, danh từ số ít đếm được, đứng sau a new. Ones là số nhiều. It chỉ đúng chiếc điện thoại cũ và không đứng sau tính từ. Đã có one thì không lặp lại phone.',
        ),
        ask(
          '“Is the bank open today?” “I ___. It’s Monday.”',
          'think so',
          ['think yes', 'think it so', 'so think'],
          'So thay cho cả câu “the bank is open” và đứng sau think. “Think yes” là dịch từng chữ “tôi nghĩ có”. So không đứng trước think khi trả lời, và không cần thêm it.',
        ),
        ask(
          'Câu nào đúng?',
          'Minh likes football, but Nam doesn’t.',
          [
            'Minh likes football, but Nam not.',
            'Minh likes football, but Nam isn’t.',
            'Minh likes football, but Nam doesn’t likes.',
          ],
          'Likes ở hiện tại đơn nên vế sau mượn does: doesn’t, và bỏ phần like football. Chỉ dùng not là thiếu trợ động từ. Isn’t dành cho be, còn doesn’t likes thừa -s.',
        ),
        ask(
          '“Are you ready?” “Yes, ___.”',
          'I am',
          ['I’m', 'I do', 'I ready'],
          'Câu hỏi dùng are nên trả lời bằng am. Ở cuối câu, dạng khẳng định không viết tắt, vì vậy “Yes, I’m” sai. Do không đi với ready, còn “I ready” thiếu be.',
        ),
        ask(
          'You don’t have to stay if you don’t want ___.',
          'to',
          ['it', 'so', 'stay'],
          'To đứng một mình thay cho to stay, tránh lặp động từ. Want không đi thẳng với động từ gốc nên “want stay” sai. So không theo sau want, còn it chỉ vật chứ không thay cho hành động ở lại.',
        ),
        ask(
          'Phần nào sai trong câu: “The white shirts are cheaper than the black one.” (nói về nhiều áo đen)',
          'one',
          ['shirts', 'are', 'cheaper'],
          'Nói về nhiều chiếc áo đen thì danh từ được thay là số nhiều, nên phải dùng ones: the black ones. Are chia đúng theo shirts, cheaper là dạng so sánh hơn đúng.',
        ),
        ask(
          '“Did we miss the last bus?” “I’m afraid ___. We have to walk.”',
          'so',
          ['not', 'yes', 'it'],
          '“We have to walk” cho biết đã lỡ xe, nên xác nhận bằng I’m afraid so. I’m afraid not nghĩa là không lỡ, trái với câu sau. Yes và it không thay cho mệnh đề sau be afraid.',
        ),
        ask(
          'Dịch: “Anh ấy cao hơn tôi, nhưng tôi khỏe hơn anh ấy.” Chọn câu đúng, có tỉnh lược.',
          'He is taller than I am, but I’m stronger than he is.',
          [
            'He is taller than I’m, but I’m stronger than he’s.',
            'He is taller than I do, but I’m stronger than he does.',
            'He is taller than am I tall, but I’m stronger than is he.',
          ],
          'Sau than giữ chủ ngữ + be và bỏ tính từ. Be đứng cuối vế không viết tắt nên “than I’m” sai. Do, does không thay cho be. Trật tự thường vẫn là chủ ngữ trước động từ.',
        ),
        ask(
          'The police told him to stop, but he refused to ___.',
          'do so',
          ['do one', 'so do', 'does so'],
          'Do so thay cho stop, cả cụm động từ chỉ hành động, và sau to là động từ gốc do. One chỉ thay danh từ. So do cần chủ ngữ theo sau, như “so do I”, và nghĩa khác.',
        ),
        ask(
          'Lan has never been abroad, but her parents ___.',
          'have',
          ['has', 'did', 'do'],
          'Vế đầu là hiện tại hoàn thành, nên vế sau giữ trợ động từ của thì này, chia theo her parents số nhiều: have. Has chia theo Lan. Did và do không cùng thì với has been.',
        ),
        ask(
          '“Is Tom coming to the party?” “No, ___.”',
          'I don’t think so',
          ['I think no', 'I don’t think it so', 'I think not so'],
          'Với think, phủ định thường đặt ở think và giữ so: I don’t think so. “I think no” dịch từng chữ “tôi nghĩ không”. Không thêm it trước so, và not so không đứng sau think.',
        ),
        ask(
          'Lược bỏ phần lặp: “Anna wanted to help me, but she couldn’t help me.”',
          'Anna wanted to help me, but she couldn’t.',
          [
            'Anna wanted to help me, but she not.',
            'Anna wanted to help me, but she couldn’t to.',
            'Anna wanted to help me, but couldn’t she.',
          ],
          'Giữ chủ ngữ và trợ động từ couldn’t, bỏ help me. Chỉ có not thì thiếu trợ động từ. Could không đi với to. Đảo couldn’t lên trước she sẽ thành câu hỏi.',
        ),
        ask(
          'Trong câu “I need a pen. Do you have one?”, vì sao dùng one chứ không dùng it?',
          'Vì nói về một cây bút bất kỳ, chưa xác định.',
          ['Vì pen là danh từ không đếm được.', 'Vì it chỉ dùng cho người.', 'Vì one trang trọng hơn it.'],
          'A pen là một cây bút bất kỳ nên thay bằng one. It chỉ một vật cụ thể đã biết: I have a pen. It is blue. Pen đếm được, nên mới thay được bằng one.',
        ),
      ],
      tip: 'Bỏ động từ thì giữ trợ động từ. I think so, I hope not.',
    },
  ],
});
