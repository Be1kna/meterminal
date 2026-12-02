if (!document.getElementById("w35")) throw (location.reload(), 0);
((() => {
  const e = document.createElement("style");
  ((e.textContent =
    '@font-face{font-family:RscPixel;font-weight:400;font-display:block;src:url(data:font/woff2;base64,d09GMgABAAAAADDgABAAAAAAo5QAADB/AAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGhYcgzwGYACEbAiBYgmaFhEICoKJUIHrZAuDRAABNgIkA4Z0BCAFhEoHhF4MgTEbyJFVB2LEHeDgkiZSjEQIGweAQH3FQFVvB3IcbeUK+A9wihJYG6OnUAshhGYwU8sJisSmGdGEOziHGsMYsqVz0we/TuoFtPqyNKPSs/LvM7A+RxU8I/hz29u6bf1GpfgMuypbQre8/NnueIYU2tGu8t/PwLaRP8nJC8/De9afm7QdQBnYK2GwylrveWn/ASjxj7d7G/DGv8iSwOPpzHIv//91ZvdJXyacUYBky5JBMrHs/PG3HQAyBmEBQ9xUe3rPQp9yi3a7av1PW0owvQNqnua7upM2RBvSkRGkoGRzFcCizKirnjbA5n/TqkoSmFHg2/2YkDYfj+6lQ6YnR/z/X6Pd9/58sTHZv5Y2LxYaPojNOQzifyuRUIiNVPGQKIWMnc2HqKbl9OQNku7+HRIDKi7EDAAwpLbQVvnRG1Km9RPNmZBlUBu6DF1G4sxB6CTBVaJOVAlANO6XalL/2qGBBkDOyK6z0dkk1dSsziok10KhipXPIfpR8AnCaTaJJa369XQGzB8w8v9nqlVaVQAIUOPINS6yfEvt7vkgkT1nMv9yE10G/l9dxa5CN8SGEwCBOgKiHCjKYKQ11OqhuhtUE9I80j+uc1jjOLrzkZYacbzRGWczb7K7LJrJzqXJJUlyOsb0DbRPSUh27Zdfhec7NNGQVhEQW0REQc2k9n+ytWtu+C8tYPf5ySPPistc5oIc2a14jGl1uk42W8spJBZUUMrQFJIvt0cAW75+9YSbKKioCGCtjqUoJXedJiTtjhX9sMcTKb72GtYwmzGgYMQSKxC4zzZggQHKPx2omLBeq+8AGlDt/3KDr0Kt73T37N6Rkmb/zn3IQ6eFxNSY8rMJJt6zkUFqyWGPARAsEfxRcMWaYKANhbnECQTeUkGjNeFafxmRob3p4Qq2mBgxMrH9cAqNSbRBdiKGgruqB5uFymLGoWCPiZmgnkHrMYpfM5qxmGYqhLCmAlIap10RDRoRR2OoeeNKBAH8tlDCVFOBUTszU0NT4Sa38ifSmEF9KrMxgjJVaQFq063STlKOIl5WvrIFN1j8NCrFYQga6lMA9alUFRYBKK/bBFoN/TpXVEQbFP7qptAw4ArYiZdpJLMkpnHbr5xU7ir3VdFcNW/NXwsqszo1rPWBp54T+AYNsxm4t9dIkGVxstGborlonprvrtqtYv4E1He8ew/Gb9/fbr+Nvw2/bsLjefIXZeDjAY8rH9d4bP9o06OMP/1bjQCQAOq4DjKbr5xMJoHk/21A5R8W8B97OM15FrKSVczmIH+xlv9ZzJ8s4hhHOMo8zmHAFjsOOOGOB5544U8AGkGChYoVL0GiJMkyZMqSLddy5rCCGyzhAXnKlKuptgYaaqSxllppra12Ouihl9766Ke/CpWqVBtmKddYxgl28i+72Mdu9nOdi9znErr1nGQdl3nIVY4zlWnc4RQXmMtdpjDSBmYyg1nMxxIjJqxZYMUGe9xwxgVX/PDGB18cCREpTLhoEQ4RJV2KVGlyxOmrSL4CJQoVK1VDfXXUVU8LTTXTXC3tddFRJ910dpiuBhtgoEGG6GmoGN2tYTVb2MpmKv8xvvNdGWg+Oj3V2van6O01OtSnvxn9EQzkSUujRPiFUf4xXcEGccb3ArD0C6ETS3SdeuJZU6tMiMfIZzwlI/32wIP5geyrhCYuEEK6DQgiOkuyqcVjS8nGIfjtOJn5pMkM+0TvoEfXyGvKRth86rVo9fE8eHz93M+DUlhrqhUCCtdEOmQmWWDax0qqxEG+nYJj5I/THvHZ0VAai/IBrEEavwMmIQS1IisEIY77oxAsZRs9kBnpEFTEuqeiO7p0pxI6kCaWzBYtGodFmTkUgDyjkAC1n2zSJijn9NDPjEDW8oqsUho3yMwNH9fV9GTwEnQA+ZYnWWqKFo50OV+x6RbtBpLBiGvUnR67gNBdojQ7Js1JEyo5S7eNMZ/uFwe/GGajI3uFx0BysRvfncdu3H6InmtpGxCvaZOMT1qZLLGvR2ZE9LKecGg2DztMe5KaWnFj3Y6yIak71OX4xYwxNU0RmJAATOyRNn6fPPJa6Tq0tGXQLpI04sL9xSxDNmmCSkAsihnpHNddYBCkJ2mw1TJsg5G5eSv8YphnPc2/WkTkyWhokMjVIvbSti9s0Q1zXweW+ufRqHFowy9tfY+pRIvFh8fsgrDY2SQcFqTpgGHLdc+gZLgSeKDBzUiqDsrGui+zuI8sV/NHbfhyTst3AWUUG5FGJBanBgbEgME4YvosWZiFvN8CxPUuSRD9hoh+fwfE7aFNSKNtz7Du0KNfd/TpZBOHSJr+E40SQhi4PCkxl8UPlkrulmt2QdyyXLcL0URlEtnCZLKVMbKNKWQ7c5EdzE12Mg/ZxbzjWSPm35SuydK2F1SkKxslXaO5Tkk1/mhHK2nGH/+g3m0PrYKWnnQP3U01oEmCSSTJZKIzRlJMIQZzEZO5SZp5SIZ5G7ZBvV5J/vTI6AQd6YNLqLQFle2yb1UwzLeZb9FrigYYBFuzLum2BMbwjEoZgZSsr2uTuiq2ikLrI385TFSXDRSuW6NicAO3XfUvQ6PBaiRrFAHt9wn1bwDA8IHcLpXh9Ul+v9QMagxGvp8Q/JfIsm6qybFs9JkgiYNvb900RYJqoKIKoW+Powv54z4RxxP8vgqw6dd7bRrDtL6Ws2wZQl1F4hgzrtj96vSK9lEuCFDn1ugu2nlUMveRGcBRASfe4z75hv8qaaOa+ksyR7dfcB616RHIOtcVSj+SiX2polfj58dVJBEPhbJIhzzSHUuqqOjRfHkfVRKAzJR+uq10ekSfknFHZctGJBnxnaPsgMX45IqRqEivkJmaaWM0KSNyn9mm8nCw7JjDhllQTLJf6tZIspujh220H2FwsKLrsOCkLEPfHU77CrVotZIa14HKUoy5DHXOwinPFzFwfVsWU+Libu8OVhCFilcB36mLZd7fN+IHY6blPUeEX1cng0cdqlIYXrNcO+/9ppvq+KW5jNCcn/aGYas98KkDw3Y7ayu42Qpzq89pZKJiYZKIHFQXpaZYyem6r8bu3JZ+ytAUDzOWNYX6/Z9i4L6gDfiqj6/ltko4SkEHrGQ0jlbbHPZYTa8FLamlkZw83ZdZ3+hegz09GrdTtdae7D96wBRQd2xVLxMHDZt3cmgrqCNBhX7Wk8G8w2Ytj/FQ77QjpgGGRI8yIse2EehxRuTEIDCiJxmRU9sI9DSj08+YrwA2QM/GiJy7iUDPx4hceBFA9GKMyKWbCPRyjNQV1VSwqxCRa9sIdMKITAeBMZ0xIvNtBLpgpJf46IBdx5jcuIlAb8ZI3yJA6O0YkTs3EejdGJ28Z6CzkPo+OMZ+jT+ge9XD2ceI8slHBrGSxwmKPUkQeVpCVzp9Fu/S7+Jd/T3BG/3BupEfE0R+ShD5uQTnRn+JO/TXuEN/izv0d4uQ5wkiLxJEXpbQI/RVvEdfx3v0TbxH31qEvEsQeZ+gcz7YX71MurRu4dr0LFdyav3zefxzbosIYjbjAMATADkK8hOcKuDyHTABEahzYJ5TVPg/YDlGUaFMc0K05lhDImGLnquSqEpuky1LuBs5s6oyagy8jIokJoIKKAV6f/Vx5bQfe3fRrnUDxx0EIHWXvJJGpqCaUGEqs0F0cGip9cQdvWKqA9RdCYSGa0iDqM+jNth2sGl40HhKpvI9s3rvafbkL8thm2nbycxCzh/cMTk9/+h7m6ZZO/8YEcQQqGfavcz2/unjYAf9k8G2syiLyw8e/DczsH0w2geCGALknv0gA6tKGaDYr+vw7Whp7p7nA2Rj/kD/kKPfMyxsyI2W3pnbYNOTFFDfDjaU8O1NB/LvPW0a8smTbT9NNk19P6U0eKV/MNXTmBOHROTsiYUgM/Swe4tMZJK/ykyWG6amfU9SAGgRIQhFTv734EnGonHkJHm7fhh66xHBAqCC6j3rTZ094JL4cP5kCRECFkyGn+F50/rnZYmCS9DZBYOFQJgzoUWnw1cnjiVvuAZrDNqZqii2Oi5DOQtyTV8G/UgW8BKWvqoqJn38jsH5ibcGqzFlOJ4TPSeu4HwmjXWDDU58OyQdWuOmtZzueF6kSTUPIFGjoIzocsCxwn2gzmucT71M85uG+BVw3AyEuppHVtJqT/yvwbfJDiMKiQbDZw/B8rar2G4lybDuddDA0U7OtwrnO6EmIhrWGlK7+3CWcBNSGr0rayU6NxgxRIXsehw3KNUzIC2DTBIRFrq1QRS9lhGrEToT1YU5VAsLa6/FQuftxLwJK0o/1wVYgAvQovEdaRtE6IvoBOQwOrUkMkDGNEveQVThTJG0s81xU5GgvxQjCSY8pfwGtuj7B5yV5cA5Vz0mxBDmoM3si79gKmXaZwZ6CaTaOlITCgLcyvvoAMNUTqgTfHBKptQrYG6219OCQ9YY2Np9xm/g5FwUS2hWIVI80s4CA9rRNjvEwt5L53pggCd6GRfnrAQ9TcfEDl8Lj+06arGFErZhPWTYvyqhr47FbRIOxt06JEY0RG1hUWWumhX77cEFDUIrG0ru4JnCtcFiTrr2vsDFHcvWPrBPiJKEhqcdCFDFvaMNi6ayUWXAo78nRsulVANJDyfEJIGullDYOjPG3ijsqI5o/rCc4vmC1zWL0b+HHOfmT1r6Vr8zj6oWp9znvqFoBkO0mFyDIemR3AJUwbfgzVmY9JKCZwm1NrLLsADjoFPmJZWoCEHibb8iTkZz4yWDd6bCG8DAM6it/GTVCdoFoAoWaEcsS4GcNMCuWdaeC9HObBLDKupuwiaRnudkM+p1/KhVB6lG1YLzNTehfohjZsC1Pko52yZqf6aHeRNw8S4KSbLGBbeclZhQxFyLSLpCARYExZ25lDU63AFjmn/KWopYMsnTwBy4A/PKlZi7w0owxNjSNslLrb1GWOv2sy1KrsnUHhWvDC9RUO1KRZjIKcd4ZHdvZEh8ZYn4AmGsMpBKEosBsXayurhaTLpSWEYjzYUiFvJhuMqO57EAb6zpqPMm0oZzLeEIqBsGZrW/8ECLTvtAVocDiVgi0z5a8hIsiC+DzmlzKgQkOIQSvMbcdfzGuEd3z3FF5T38ahGAAvM1s/w/Lx9jo6i1TiyK7MPw0sICwKiosWGGa3bnoMjIWnmGQ13O4TZ1ysDyuRQb4ZKBIwLdT1q7d9rBT/Ya7IUZaZsKVVHvIKoVOk6ouT0IodQV1bpiZ4kzHJpWrOjBLdgit3eI0zlE7rB8+ESxyxxTvoycsym4Bbd1357UpCSVSVW5y198yhad+/rFH2NWYPwNGFba7eDVYZ2Be7MyRu0F3FN+S9fQsnOpLPbEbIxv2VciCR7g0g8QDofzSlw9cfTorAuf9cmyHguuA6sKPQYtiaTllpOtAgCXkuQ18ECXzTBwm+hCL4wYDO0XTCct22/k4BXb8EDHHX5aHuOBhzx4H8wCjeatJvICA8oufImp5Qv7nmDgC7Mg87GV+XSA8DeaFv8A5+3A7oJaBgYKxA5Af7yVb2htSItS8biWZE9sxch9mK8yaiF07+IW5bsMjN5T3dgJlwjCjXCIeuudNtQ6aefQFXjkuBgIEsKa2wLH12RdnWspBrgL6DrypG/VoS3ATlca8CwkT/FYQ6/9RYUQ023PefxUnS2uwfXlHwKiFRL+tMsm+jcacqTxmuf8DnPOb/ZFnQYS5wNtcIpTWATNT7ay4fLk1Gsfa2f8+gWcdBGlle5AEhRIbkojSZCkSRAgkuRDs66QHB369a8M4UOC8gn264/6kuh4mF83ulYokuJ8jsQc4JW/bDX478uuw8a+Z1oBNeSH+nCSkoiIKLweD45LzfxpgKZRUt1LcbeIr7C0FKLteodgB486NNDJgtI5PcVTpsq3qyaBlhD79vf5uqtYzF7wEFV/LgKN2eyCgwqtH+QLlkJTMmVcZZ/RYVASesV6RO9dUNlloFfOeXQZSlZK55S595WYfXrYBVgyeSSIWgnxjPdYBEDUl51FUCa27BKkOaEtg5lRBzMTyDuCmetRxtTOWTlup8PInC6Ngp6QIs9EUyNXjidK0aZbXkd/RBS15E70ae6S1s4mmN51jqGUC40U/NmJPGC6uTjEcA+SMbD/YRkpSp01MteqZ/WAYYMhco62LJyqDuDRflmsIgLtjmxXT+REi03WOSkFhdeAs5YtkHR9GQuOFylgKPHiwedqrtBNThiAFwVl264Yq6Hrg24EKpfbw4bZymSDYjqx3/S1ECQWhhwMXUs4yROlWJZ3kRym8LYtbc1TmWDjHI9mea/twl5tajYX7kUCthBXfEEqkQfFfNdARKqGi34IkMcbFvvBcPo4C2MahUR97HIrglhybIR53j6mXLIG4xIkss+uL0m0X0v+K9/pWjUA5l6kVVa9lCqRR+21Plkg9QfBQufoz6kB4vB1V8rWiZdjMfbIx7zC+QrZs29CfBKgwr0qCkF2+DHCiqEm8jWjsQ4h4sWLiO8t35o3euNDw8mHzGMWGIHcEpn91/UY2z/HjKumpkOUF6cJCF4p6jDuwhWV2r9lIU2KQ1Fyh6+S8Ib40IBwPTdnVua/px3EAYbGJp9d+M7Eq1sb+1slyOh+JjGHcC8ug8mJjz1SEwS6ptww60SVZpTVFA5hMRO6slqxxiti96pwPykeEAHNma2/A5XNEEtiv63Em99ZPKYQ0pyjC/hJ9soROx3GA4pgc9kAIFycCtIIenoNGzXasryp8NSNfWltUrzuLnv+yZAzms/HZshG701+gfOF6I9FO+xuphQXrZ5vBOISuBFe0YOgUT5sUTvjInolf0uyobCfZfXWqndEjTyouQYuO8E1aSufPGyqjN+VZZBByeB5nu58UDmHyiURAXSuraNs2OdyDgjEczOS0tpJFoU6KgQbvnKSF40xXVgPTuq+eF+uKUmbuf5st4jxfAgjFyawnrSOkZPQQncfCZHzrJYtwCsfiUhrf6bSDioX2pSt/pF1itrnnqFo1FQhEu4Hll4vrr1uRfEqiPY9J/lWBJepKi5DLEODCGuER5j89YR1EEfbHB14u8euFJfOurqrdO/vPwlDM0OFPLzVOuY1KHwxprHv7RGlGRydVB6e6mm5F01IIFAoocqNfuVaf0GEUG1PgJUg+/qsAZ+zF5jVO4a93qB6KZmT1zS2/f2qE1yZuiL8/t/J27Wxw0qXEvEdQezDlfLV/gWPKWAiK6NPfOVOoiGS8y4YoXKFhJDamzE6O6wbYOPIjf76W2joB+/+EUDX7+hjc5dno1rYwV31mqH30N+qj67yHDeAurLnueH88Hxu2XFbN2JmJDHBrcCjRkjaZvia3EFn+CD48twoHEhCSluPyvtR1+qI9HYfgN5mzAXvaO/QZN8NwMI9u9NlFS1/XLQ2RpR8S3H2eGcZz7KH7c1poisHtG6W/Js7Jgt3jIPPopYY43gzQVOLtflCHF268BiXfyBaC96n6xit1//5pLUoVmSve/Njrk1XgOwqHKRwkNRuPkdHnAmqYWN2BmEqpLXCW0CAyNRopRi9AIoZlXRuCRZHv+plLnmLLpGZeKUzwUWXMcj0Uxov6vqwkVsiMqpkqfTIMT50quW1XANteM1Z5ZCT9U1u8TnFPtjSzyMebCycKODBaPQ3wZX/1JkWuo8Kh9l4/9pJMAx5E8l9HFpdyYadxhB1BvTXDqemXjOZvPT6anlzfo6aPisrzTgXjexDR4EkR5SL8SyLbo9z8cr/pjGCxqmxNECE65/nTuMF1X2l4SpIhJUrknN533dEqCW+83vDIW6JKvi0E1g1scyl8GfCnhf6yksy+/DbdlPPhKga+dZygmKEx1V2G8ElX+KdHD0h26sddscLQjRFNL4eHXzci3tY/JJr7Vn5B/bbHeVRVLbxUKbGWTZ3+QvRwQ1zz/vwg3vP3h/aXr32DaR1J842ayq+Hluoy1pZbZcUvXaTW2Kh+YRxz1Fjl3d98IiR09X0v5/28xui+H9UvpLid83/jr/H/39nS0qQv1uH/s9/Pj+LMhQFdAwKonxoJMtpmMEb5Zc1AVzXWWx2kU+6y9GhoDL/YFgVbjC9n1sF/yDBFFas55taL5935hE7ndSbpUOjp9yHC8KrYEBAKejGNq351nC/rtfFZrwzmC/8pLtHpuc9tQnT+7nb9V9MqOqzdph39Ky78+lcvrz7XTMM6LSCjhsrTituCpKIm/BwIsoSw9F14/qyep3aZrfrWgHKHltcysU+6R6R+5idaJ1w4X4myffJQ+vBS/EM61X2viC9n0lbutpxoevSP2xEaTFudhIibO8AL6tzSZtMZ1yk2nG9l86hxfqEtdIbYJe/cCG3KjCenzNfiP+l8iHU1ZNBIOf78tj98MJBrn6wq1uyP8uE8IHkFgO3ZuvdfEje3buToaWDjgSv1MFx2Eb2lltXlY3JeJFIzdi8APgeGex+0RyNZHq9UJ8A5a0COK7DPcSirXysYy9TO+n0oqvox/PkjG7jdM8fINzRGKTk28Qd/y431tU2Ydf1MVkEuwRwwZPufQQ/FqbrDc7fz8zPL+DHFGeXP/vyswZ9eSc84j75+ONvQyrosCD1g8NCbZjIKfJgIpGUSmuLZLbq0mgI1Qmrxw0kq4nqz2Lab5gPAU7EQ6JIKoNBs+hQjs1CaelsW0c6FiEC1UBFfX7stXz6J340I5kSSxqD0ghRQEqohRzUSnJ9yBl9D9H7JT4QfI7ZbzvS9RHyxf3izoTWMTISlFRSuqoX8qz+DlrQfy6FVWVOXeeLAiLnqff5tXnux/E17kIVP46GJi75UKLJD0AT6TDKSIgxRvZO2u5Du6gWgTplntATcZ2AExM8orxjwzmmaI37GpZyOSbUCUaYJZJIKq4667kwZuM4TPoeQmzUgFRdQif02Eqa0NjPnTJPQcaQrltzm0KUZYCGPe1qW+Ea2cekDy9puOcNDWqiJu9LUfatD64Kk87eRZlwqNsbZJ+QTpAJvuBeNWOypipHf8WVSHhOzo5WbN0ZuJ0sewCtoqu1e1MJE0KvPvcotYPDQicZ0wH0Ehs3Ru9Bvs8GKNkvWWYx6QJ2N5KV2amNFogHsDnIuNC2DDc55IyM6qUQjRcVlFoqn1TD+1LY0jWLkP0wUSgUEgHBMmHy5D461z1ArRf/pJsTqkviCT0lxwScMmmTmIVKrW0qfKqutASLXISIb8hNGSJ7MtRiKPEe4yU3LyxAa0ZEdzAt3KNtupvKLMfQvACAmrC7XJ/46nSNj1yFJ8DCWSwQV1a77BfTfQEMm2m2Hhbzg8MnXcJuRkditpUFAHorAKyMVSirH3c/t12tqVPuE6O3QI9XOIm3gl6oj0WdSauyuBvPpGbUwifzXd9Bg2aPe2kTUNa+W3wJTUVP+DsuvLldRnowyAGD7dfylGPFRkF1PDLXBnHlLlQCqaSSvSHz69UOKFNySqODt5Tn+/CAAgViRgfIQlmLUJs1Ivd+esCQYBkOeOoOEIZYvqbOsV2vJhFXq7y6e5E4nyzs9nXT4uyO+zmo0JtKSIQ5rEW4X6bSV00zmyyVikJK9LgzU+JqbFrOmJG2irALK9a7CFMAtXsETxOg3OZqLmgsvEMJfWxeOE8FSoQgHLhYAy2Sc53F5oDvAcMczjH9m/LTgWXSMB3L2tqtWbXab0bZcSPRcKs3u5oXpzpqu1pkhoW+2mzVB0dRtDCMGmDLXVyxV+rR+kiCWlgHT9w6SrF8LIE74vuU+Qfwyeei+NmnY2pyS/L046knOLnzUaFC6IQxSUm2jF/T8G2gJe/n6LGHibi4J92N5r1L7BNQJojju8YjCuVgf4YcGHCp8aCr4+J2YfETFFZVxeJnNiwgalLIZKL7AlguzDTN/4Z4C3AmHxJqSQe6Dbng7osfMguBAmMlq/LxlNYrsVTYzEHOvO3NMuuU8Rvw9KkofvI8NYfR0TGn+5m/+thMYgqeME8qh1RPH8NjpTngUiy0dlQ6vgc6FjSnT6bhkiashd5gfD+3rMP1OMNaIF9c66xWy28aw1p8QiakhgyLUN9AI7CI4qJEs7XavvlDB3cryZpiAoMMOrxs5Zm4TI0fK1MuvieHgV143KrK3T2t8kwrB5RawIWqwhM/IKAZi0NGw4NS9jS40kRcdfO2Ng4baM9tncmKLr74wqs4DzRwxc5e+aPfR4PEWfq3u7GMKtURtdbKs6D9GHJeyMB0FDQIVTEqzLLFEj4SVjf8qa1aH40RJoS3NFFttEZOAmdBOU5bNh5Ofi43PgQBgaLHOuU84WNA6+LeNFZKq5Ko61ax/w5fWZaRfvsJ0PfYm0UQUDQSahinCT1caZmAwb00zNtQ5TU0RRAnHNkipQnlyrhv1YHVid9+RAKf8PH7GRHIOVos8/52gUVSO0R+pyKQKwT5UCe2uUK6Wrs3YWkCTGuxc2BQLpi22fn5PiRVNB1KWJwnNAvnG5ok0w0UoXKDlAgcXFWjwAEWWpQclzlCdXUy4aMoiAnhefLMDYSw2ImayMRZ51AfZ+KhlsqR2hIQhZ0Mh7uk/1qLSJbCJgJVrQ4OabpqazJFNBEt0x3joe6G43BRaEEk33MVyXfSRw2SJxfFF/D6UnS+xtASDp/V4owxHTApyA+brJr3IDlfTHuR1McktExIp4FtggADw5af1MLw5CVNJJqlNgS0mo5tXZWaNk9pVduCK1J4fo/yYw5hJ0/Oxuzt+SYrLPQNZp2YeCCpEnBr4MEAK/WMQWBN1/5IzUmZB7LEFtaLu2lfEOZPOppVbTctiPW+mU7oHMnxdjdFQTPv0RkLssZWungLw1UKnnITmD6XukcUgx5SU7m8SA9mBF5IhqBClZXD1mxHgxsl4vQOpQ54A0GUy8OtKJROa3e+Hn6YNgPkrcBFwvfbq6vH7TZQlQg2dLwSwkqbwijZgBKLhUgkt3VxBX+Fh+k+HaO8WtRNawR4ZuR3cfqPMEx33H1jt1VYuE0PikV0eb8OFiasgqGHcgNeLIV99sV369uN3q8zr5V2QBdydmCG2xwe0ztnd1t1FBSu7wetLnbuLpyoM2WfaP/tbLA1fl+TE0ySyejbVsX5xzEYT3dHXcwukfDq/anxUwmOElwmFhJqes9os+IML7u4m0S+rTzsceYVC1lrfrf0uxc5LJQEuX4MRomt6NZh6y42WWEh2Z1dKrMjeU/wCldWZkskh1xLyijN/1jifQeEVMWc+A07gMXUZSUQuT14LfKcT1ajzWlXJFtAtr8Two2TEgciYzzskL+oKOMSXYfJSiQVJraPSDUoer2QtwZGUjQJrmpOozW+4E+VzrlSwVH2ONJKM8wcSe2PMBrV2KYQcW9qmcd2YP2bj9xKVoSWRjVvg7dFsew5H1hrDGhxpIJ6tWPnz0ue84HW5Xmf+XyWxQTs6atYB68OJrUnllE8HUAkikFRnEsIQnCitYJrgcWaRzlE6mw0oVeRyoTQ2Fjyxp6/RJq/h17zjWOrYTy2cBOIHr1VCqw0MxmRMSRXIAYhDhHxlQuC5SVSaFDLzlXA5srWeRkygI6JmTeF+5PTIxlQgO4cx2JBnNrOa2KWTBDiuZwlQPu/n9c/nAf/bTQVRfbDqEjlMDvVEqtd1Hl3PB6opLtNoU4eE3pSCyaATXvKlwfg4Vks/fQY3P3vafmzMceAoqCxUge8APpGQIiUtpAB3th1T16/SwpJLAPldDO021c47xspyJgIGJBfQhdfLENADCq4anHU6N6FjWW15nrkOByMLEvDEuSJNi5keB7b5ClBrAdvPP1JTuyDK5Aqhk2/aWZ6QxdizayeMH3E0g26h1jDR2S1KeXboq7pNYwbsSCF334alHU3HG6nv9LsWtZ3ozklpbsq3fGEiMpeAtXax16az2uT9yI2pMmvX7vo4Z9CBgv39rp31+O8WZxR5PExwlQQdZ1WEuA8nR12zu2+jZfkTtpE4meYmOsPH9iJFtgSOg143E0/NKHZfwQXdJiDklJeWUnhnKK9zUeJvAYcs4eDoHcy4Ro+n6XOsVCYSq7TNUkRJhr6I/PzGhbZdiWNwA88qAvZC+q2qfXVcxsvOtybxL14fdjjOb/tv19INwDQRw40+KdFuPUdfP/6HyCEG3SeJBGpOUW7CFzMlvQ2XEoWkw2d68dyXxD1kpdKWNf7Biw4O6tPFLF/yEyW7DfKtIu//ps+9UfK41y70YrpBthfP7lPI1rUwZyM+yu6e3e/xtNQoPpXL+FWWw5C9CNPsIqQgBpRv6wU3KSmO5+vQcciFaj0hjom4LSR7cFJpWQFg0Q0BcapoGkVtieQPL7JxEETVKZ6g9TWcLjYN/BmSCicyqCo4PrO1Tfl/hBGN2Xa47tL9wGSva1oE3CoIU0W78HfXddIlsrRUUhVed+UBFtPnKc/7FZlnAqkstY2ofN2/viKIMzoYAiSGBVLBDe8G2Wq0Rpyh/RXpYY9CbIJ6N75502w9rfYQBH8DWQCU6bYOJOHlSpbGyLt+7FTNWWbCFL7kKie6lA4jVQUsUpYIhsLwI1JZ63oBuGTDUWO6+kFFRaFYlmwxQQZ9MFkb6INV5sy02kRWMgTPkKmfIPwSjNz8boBFmre1pcRzALrt65avNa03n1Hj/Fr54niM7rwDDpQ408IN1iovGGCPXgUFE7qw6r9WCiYD+VQ6bFTnhA+5dM15A6q0rrBflO/PvErGqqc5UGJlI/P5HBpDWq625vpJsH7T4xBNub1D/6aAGGu1R/bnRnz71duEwLsJxruLK9TZsG2NErkkoZD7RZQn5AdpWRWHqJ2pDqIo58LmS3M+2PYNH2Kz/SWixAoWBRZCR8c5Fl/hoK4VHqByiHDoabYVDF30qDtmzZP7twPQ799TOOpv9kqQz88mD2NAS6VinHWtnLZzMzM2x+Yj2a/bCCw/QrOplnQw8amCddb+O0f4ymnCU+o6Us0UqOt6vaeqp7KoSovuMU4bNj/TOPrD4lDvG8sgU5xIQ/3uNPye2+ur2QukhCkmDJMmmAVssN6MtGaXNsfiVhR6GPIg/QYu37Mk3QztUvXXvBqmmWD19K8/pFmae4z68Neq1UrDMPdhNBF4hj3uB6XJiELkY2wJQpM2QGvbMq/h22Ij11+cLg2e+5AAiwF58bDofZv14qF8dbkTjxc9I7z0HeJXRtfJEY5MnqXz5s9+76uQ8CXvC88TFCuu7rVQhWsfRNr0mEG3wGIsJ2MvDdB98FfMZFJWUZUAoLgqjDAHyR2viDfd1oRgje7fGMW9wtDuAHnZslNRhLRYvdky/rZ5WvdTsrQUsMlmffCh+k/HFb+LCoZJiGWiTitLq5piEzRdyplalnObNyFA1hQNPyj/Gn4MIJlzdcm4bEHUwtGHSfMIdFH1qslz4MFgJ1dlfEwPPHQHl4qIGqeChc5SluSRiVQ3ilL6eKMrCQwaUChl0J5AtgzbdElU8VHl4t7Gp482doPJ8k/GhLEVXhMdko1a2WfyxbO7dBYI7mBCMyFvM4Li4/jCcXUD1uWHgEsqXpSk/3X5VWSiAQ0yEBklw6rmZNcVPXUNL9AtEb41YqSqfv+CwS+mwpyplJnLBOcEu/w4aW9QFLRIIcFMiwXTUh+7QWlpDlG1RCc3yflAnsJ/rXAej6XUXRy7YNR+o5SZyTCl6JTPFQiUFnAKBXL7Wwf5OnL6JAkOi7DC8nz9K+ETfrrcCcLez4eFEKUo6BnclEfV3glKkxjEw+da9TfJkDMxkbUPSoNyTyhV1QwYXo/TYgeDyd56aPV5YkrbKwO8tUAldyYV+7kjozlkhgYChGxQuUKpNIwzhN6VCgmzO5Nl7LIg+1MRS7v1g4qufy2chyj2rXK7x02Di/ouyrnHEOWauFcCSoovyWgpgm74sflHTYOJd4PXG6VRZTAglFgDkChRXACyGuWnJa6oDHGS/5WI2L6NQkMknpP5QV151YbLFhz0CX0Ce9yj0BJIL9SjiJ2Z/Um/qK0pg1QXylItO83MIjH4b74yYyslFnyMCsPwsKAS1BpF3JDxIn0NT7RGRK5oYu3kJOSMsMJY2+O+7VLjfprC3t49SO5uK6ewz8I83uBL74Wi776Um8Z+FLqLvqwGb/qxlbKarnFLWfiKGwaKVWuUB8oLcq0me7e78OvFHr/68EnsTevAK8YE61krjZUUE6eB+i0eZ1e1oUIbxvmvGut6jjI3OQKgst9OdKnaCuOdIB001DHzBjtUMqO3relgrOX9N5pivxGWUrGb6hcZMG/S7afqtZHD7sT4r83vLfmY+e6TMPM5enM67L+Gh06pXxhs2v0TuEjna4KfKNrZ0ivyETh7PlwjyQ/IO9kGdXdTIM7mLb2Hqv9hOJfYUJtiOXXxKWvdhxXTtuPuWfTbbWR6i8+bCC4xLmKBm4jX8S80mihIACo9hOsu+YJvazUJsxeMHD4WJt6fuhFaPUQKGJlMESM6mgBXhOnXAAhR6PzQLBuWSf0liomdH6ziLc3At3qBbZvcOQueueNywPJjTTQdnWbGuBP1kcSy84M44EsZuwA9Fq/fFWrVKcK7doLdhox+P8QEuyCqwKHFRAmG+5wecXAEuBN9brhCtLb2q3BzZ+3fdWUCrEnPmOjL62viFfc0XoPgYMZD3R+vD+PY+iVH2flbY9VJEX+Q/ri8fFp38bT02V8VMYRAnA9OJ/pbhrv+Hn55E9/DdDfPzwAv9hIUEn6voovHjSvHhN6krtr8Z2ui3LOAWgzUabzIJKdW6QL4WDBK6wm225h0brcVYf2t/YdonATC7uFuj/wAtEN0Op5h0wQ5XiyTqWLySox+/ReXLa45eDI5TDJ4wO/3O3AjaCO98nWUm0lJwaqWu0JLjHx0XPQDdSOcmWHzL0ouvz88yeGqBSd8BCNW6w5AZwwHm8OnJY4DWenui51gBjg5ivWMFmVNIzUXHn7Adx9HxMWY+uMPuACur9PQoAQRkKejNPw7u5r5Wd1lOZFjB+v89M1JJ2XNO6/+HxPp4fzaYgQ2qCxTTnzp1Ps/OLhwZSLRz4lbWZdCJXxhAto3efl05Bc9I/OJT591d+ZP2Nr6/UlnWI9mXt6/jn3/uquf94sPZzTeBkZwP1I3dR3GR7zPG3wmObXPKf5/llYMrnb/+AgkiWWV9nMmq2cNIK4vDtwN/N/feRgvdST59fuxOnUNxV0ztK+nJwNi9JKupjSWm3Y28kpbaCEiZN79dQBUYzYfA131g/Bs0yc3FgONF/YJRqVL3CZ/XlCYGMB8kQWQxhzY/RrsUyAyMPMYhOzZQWH2GTzWDhhIzKnVCWgMKKyIV+GP6yHSkzEn90/paqkAvUvluSv1fr9tlHPs96N2W94kRhbDZekLx4LYOhoORBLL/JUhPeh5V9XUyk710b617RJSrVl/L87Je9Xkk49oRqZwykyqo8xpePU2ugJuVQS9oYgAATw6G9M8Vo455OlKv4B8D0cn6H08arn/rz5AQ3Y/hoNBioEwEClXQgRMSv2HyujMz5/67vUA1guvqrO8TzfdDTVhNX7P4OuMq5ffHPsrR75Xu+cNa6bvDt+76azJ2B6GLZL63wmSzDey9ZNGRqeJXcSGPJSXd8OHf+z1ELy+4C++I5Of6um0+lklwg8IYMtISxQKNDQNGC33UQQwJJuVMRgBe6KNTQk+PJ6SMGex0MqeZYOGYhRNWTEmzZDJiKk2PZ0DHqoEK8ZIEv86YN1NkhP3a7Ig3EG232eP/v9DdJdvPrK1NHAIF0NNlhjFToapEKSBmI10lV3lfq0NpvpapCsa/XXj0ayOAm1tiKqRVrLd6G1c/9Vk61YS42UysZiguHVtxbrb4ChZqh116Odf4ZKWaOJQbuGlsSZWvvrpavORblQZdQ9zAic5QidtdYuhiowzDi0q53BAFyrQqQYGtV6cnOD6MHGtKtyswuNshhUNOvpqC+2yw/KnaDzoIx5hx5Y+d3xBERBQSXEGU7RyQY628hsQoXpItwzInR1mrOcI1KUaDHOc4GLXCJWnPioBrO78YNf5grdXWMOm9hMslcfv3K9dBmuc4Mebn7Sy8wcL8hVoufHuti9uNnXYkp1bS33nBoGmO/3z0A11VJbHbeoUKVapbrqqR8DDTQ0RCNDDTfCMEvQbaGx1zTRVDNTaK6FkUYzhlEfCfPU2njJXto6zBEWsBAXXHH7EBn+ES//p4tRTGLBfj7yic/YyXeMSfjhwDoMLMOEE0GWYsSaP84UaaeDPAVssGUbW3EUS9awloMc4gTb2cFOdnFcrIznABZibQJ/iw32vGU3GoEC+IOOlostlmIXe4JZmcxEpjGV6YyjvacUxkEcxYkZPOQ2Myl2lwfo/Y8d3VleHjt8+Or92N3bO0w+u392+bK7Qyeuxq/d8rjrXR77+73h6eTVq1dudE6nLzN9/PbVpw+vp+EDiOZO/2+VzD36rxNpTqf5h/c5cj3wVdcZOvQL/570hejrBdJf6rD56wL34Pvd7XpuDDnouo9mns/0ZuzMOS/zNHyZM9eJifZEUt6bf/B/y/Poc/9zF8DgBQkX8K2G5OoyhiU1/P6EJ/9yXiULZp7yx/McxNbKfNt3tcPlET6aSZ4DU+WpHW4WyP2i/9+s2JdNyXPmV2UxgWEXAAA=) format("woff2");unicode-range:U+0000-00FF,U+2000-206F}@font-face{font-family:RscPixel;font-weight:400;font-display:block;src:url(data:font/woff2;base64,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) format("woff2");unicode-range:U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116}.z4j{position:fixed;inset:0;z-index:2147483620;background:#050606;overflow:hidden;user-select:none;-webkit-user-select:none;touch-action:none}.z4j[hidden]{display:none!important}.lae{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 46%,#1d2123 0,#121415 55%,#070808 100%);transform-origin:50% 50%;animation:rscOn .9s cubic-bezier(.2,.7,.2,1) both}.v2h{position:absolute;left:0;top:0;width:200%;height:200%;image-rendering:pixelated;opacity:.012;mix-blend-mode:screen;pointer-events:none;will-change:transform;animation:rscGrain .48s steps(1) infinite}.b57t{position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(to bottom,#0000 0 2px,#0000004d 2px 3px);animation:rscRoll 7s linear infinite}.q4af{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 160px 40px #000c,inset 0 0 22px #c8ffe008}.y55{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(760px,calc(100vw - 190px));text-align:center;font-family:RscPixel,"Courier New",monospace;color:#d6dad4;text-shadow:0 0 6px #d6ffe655;animation:rscText 1.3s steps(1) both}.ank{margin:0;font-size:15px;line-height:1.9;color:#b3b8b2}.zn3p{margin:0 0 22px;font-size:22px;letter-spacing:2px}.f1f{position:absolute;left:50%;bottom:calc(30px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:10px;animation:rscText 1.6s steps(1) both}.z4j [hidden]{display:none!important}.i1ib{margin:-2px 0 0;font:11px RscPixel,"Courier New",monospace;color:#6a6f71;letter-spacing:4px;text-transform:lowercase}.u4d .lae{animation:rscOff .38s ease-in forwards}.o49{width:136px;height:auto;image-rendering:pixelated;filter:drop-shadow(0 0 5px #c8d0d055);animation:rscFlick 4.5s infinite}.g3e .lae{animation:rscTune .9s ease-in forwards}.g3e{background:0 0;transition:background .5s .3s}.e1e .lae{animation:rscGlitch .32s steps(2) 2,rscOff .3s .5s ease-in forwards}@keyframes rscOn{0%{transform:scale(.7,.004);filter:brightness(6)}35%{transform:scale(1,.004);filter:brightness(4)}60%{transform:scale(1,1.04);filter:brightness(1.6)}100%{transform:none;filter:none}}@keyframes rscOff{0%{transform:none}60%{transform:scale(1,.006);filter:brightness(5)}100%{transform:scale(0,.006);opacity:0}}@keyframes rscTune{0%{transform:none;opacity:1}30%{transform:translateY(-3%) skewX(-2deg);filter:brightness(1.6) contrast(1.4)}55%{transform:translateY(5%);filter:brightness(2.4)}100%{transform:translateY(-1%);opacity:0;filter:brightness(3) blur(2px)}}@keyframes rscGlitch{0%{transform:translate(-6px,2px);filter:hue-rotate(80deg) saturate(3)}50%{transform:translate(8px,-3px) skewX(6deg);filter:invert(.15)}100%{transform:none}}@keyframes rscRoll{to{background-position:0 300px}}@keyframes rscGrain{0%{transform:none}17%{transform:translate(-37%,-21%)}33%{transform:translate(-12%,-44%)}50%{transform:translate(-46%,-8%)}67%{transform:translate(-23%,-33%)}83%{transform:translate(-5%,-49%)}}@keyframes rscText{0%,40%{opacity:0}45%{opacity:1}50%{opacity:.2}100%,55%{opacity:1}}@keyframes rscFlick{0%,100%,92%{opacity:1}93%{opacity:.35}95%{opacity:.9}96%{opacity:.5}}@media (max-width:560px),(max-height:560px){.y55{width:calc(100vw - 150px)}.ank{font-size:11px}.zn3p{font-size:16px}.i1ib{font-size:9px;letter-spacing:3px}.o49{width:104px}}'),
    document.head.append(e));
})(),
  (() => {
    "use strict";
    const e = window.MI_CORE;
    if (!e) return;
    const t = [
        "11110011110011110",
        "10001010000010000",
        "10001010000010000",
        "11110001110010000",
        "10100000001010000",
        "10010000001010000",
        "10001011110001111",
      ],
      n = [..."by_aln"].reduce((e, t) => e + t.charCodeAt(0), 0) % 5;
    let a = null,
      o = "",
      s = null,
      i = null,
      r = null,
      c = null,
      l = null,
      u = null,
      f = 0,
      A = !1,
      m = 0,
      p = 0;
    function d(e, t) {
      const n = document.createElement(e);
      return (t?.append(n), n);
    }
    const g = Object.freeze({
      screen: () => i,
      mid: () => r,
      text(e) {
        c && ((c.textContent = e || ""), (c.hidden = !e));
      },
      live: () => A,
      sound: () => a,
      heat(e) {
        m = e;
      },
      pass: function () {
        if (!s) return;
        const e = a;
        ((a = null),
          e?.pass(),
          s.classList.add("g3e"),
          (m = 2.5),
          setTimeout(w, 900));
      },
      fail: function () {
        if (!s) return;
        const t = a;
        ((a = null),
          t?.fail(),
          s.classList.add("e1e"),
          (m = 3),
          setTimeout(() => {
            (w(), e.wake?.());
          }, 820));
      },
      shut: y,
    });
    function h(t) {
      const n =
        "closed" === t?.rsc || "captcha" === t?.rsc ? t.rsc : "calibrate";
      if (
        (e.run("rscLeave", g),
        (o = n),
        clearTimeout(p),
        g.text("closed" === o && "string" == typeof t?.t ? t.t : ""),
        "closed" === o)
      )
        return (a?.deny(), void (p = setTimeout(y, 9e3)));
      e.run("rscEnter", o, g, t) || y();
    }
    function y() {
      if (!A) return;
      (clearTimeout(p), (A = !1), e.run("rscLeave", g));
      const t = a;
      ((a = null),
        t?.off(),
        s.classList.add("u4d"),
        setTimeout(() => {
          (w(), e.wake?.());
        }, 420));
    }
    function E() {
      (A || s?.classList.contains("g3e")) &&
        ((l.style.opacity = (
          (0.11 * Math.min(255, 24 + n + 70 * m)) /
          255
        ).toFixed(4)),
        (m = Math.max(0, 0.93 * m - 0.004)),
        (f = requestAnimationFrame(E)));
    }
    function w() {
      (clearTimeout(p),
        e.run("rscLeave", g),
        (A = !1),
        (o = ""),
        cancelAnimationFrame(f),
        a?.stop(),
        (a = null),
        s?.remove(),
        (s = i = r = c = null),
        document.dispatchEvent(new CustomEvent("mi:rscoff")));
    }
    (document.addEventListener("mi:unlock", (n) => {
      var p;
      "s24" === n.detail?.scene &&
        ((p = n.detail.data),
        A
          ? h(p)
          : ((function () {
              var e;
              (((e = d("section")).className = "z4j"),
                (s = e),
                (s.hidden = !0),
                (i = ((e) => ((e.className = "lae"), e))(d("div", s))),
                (l = ((e) => ((e.className = "v2h"), e))(d("canvas", i))),
                (l.width = 320),
                (l.height = 192),
                (u = l.getContext("2d")));
              const n = u.createImageData(320, 192),
                a = n.data;
              for (let e = 0; e < a.length; e += 4) {
                const t = 255 * Math.random();
                ((a[e] = a[e + 1] = a[e + 2] = t), (a[e + 3] = 255));
              }
              (u.putImageData(n, 0, 0),
                ((e) => {
                  e.className = "b57t";
                })(d("div", i)),
                ((e) => {
                  e.className = "q4af";
                })(d("div", i)),
                (r = ((e) => ((e.className = "y55"), e))(d("div", i))),
                (c = ((e) => ((e.className = "ank"), e))(d("p", r))));
              const f = ((e) => ((e.className = "f1f"), e))(d("div", i)),
                m = ((e) => ((e.className = "o49"), e))(d("canvas", f));
              ((m.width = 17), (m.height = 7));
              const p = m.getContext("2d");
              ((p.fillStyle = "#8d8f93"),
                t.forEach((e, t) =>
                  [...e].forEach((e, n) => {
                    "1" === e && p.fillRect(n, t, 1, 1);
                  }),
                ),
                (((e) => ((e.className = "i1ib"), e))(d("p", f)).textContent =
                  "engine"),
                i.addEventListener("pointerdown", (e) => {
                  e.target.closest?.("[data-own]") || e.preventDefault();
                }),
                s.addEventListener("click", (e) => {
                  (e.stopPropagation(), "closed" === o && A && y());
                }),
                document.body.append(s));
            })(),
            (m = 1.4),
            (A = !0),
            (s.className = "z4j"),
            (s.hidden = !1),
            e.hideCalcResult?.(),
            e.input?.blur(),
            (a = (function () {
              const e = window.AudioContext || window.webkitAudioContext;
              if (!e) return null;
              let t;
              try {
                ((t = new e()), t.resume?.());
              } catch {
                return null;
              }
              const n = t.createGain();
              n.gain.value = 0.32;
              const a = t.createDynamicsCompressor();
              ((a.threshold.value = -16),
                (a.ratio.value = 6),
                n.connect(a),
                a.connect(t.destination));
              const o = (e, a, o, s, i, r, c = 0) => {
                  const l = t.createOscillator(),
                    u = t.createGain();
                  ((l.type = s),
                    l.frequency.setValueAtTime(e, a),
                    (l.detune.value = c),
                    r && l.frequency.exponentialRampToValueAtTime(r, a + o),
                    u.gain.setValueAtTime(1e-4, a),
                    u.gain.exponentialRampToValueAtTime(i, a + 0.012),
                    u.gain.exponentialRampToValueAtTime(1e-4, a + o),
                    l.connect(u),
                    u.connect(n),
                    l.start(a),
                    l.stop(a + o + 0.03));
                },
                s = Math.ceil(0.6 * t.sampleRate),
                i = t.createBuffer(1, s, t.sampleRate),
                r = i.getChannelData(0);
              for (let e = 0; e < s; e++) r[e] = 2 * Math.random() - 1;
              const c = (e, a, o, s, r) => {
                  const c = t.createBufferSource(),
                    l = t.createBiquadFilter(),
                    u = t.createGain();
                  ((c.buffer = i),
                    (l.type = "bandpass"),
                    (l.frequency.value = o),
                    (l.Q.value = s),
                    u.gain.setValueAtTime(r, e),
                    u.gain.exponentialRampToValueAtTime(1e-4, e + a),
                    c.connect(l),
                    l.connect(u),
                    u.connect(n),
                    c.start(e),
                    c.stop(e + a + 0.02));
                },
                l = t.createGain();
              ((l.gain.value = 0), l.connect(n));
              const u = [
                  [50, "sine", 0.5],
                  [100, "sine", 0.18],
                  [150, "triangle", 0.06],
                ].map(([e, n, a]) => {
                  const o = t.createOscillator(),
                    s = t.createGain();
                  return (
                    (o.type = n),
                    (o.frequency.value = e),
                    (s.gain.value = a),
                    o.connect(s),
                    s.connect(l),
                    o.start(),
                    o
                  );
                }),
                f = [392, 493.88, 587.33, 783.99];
              let A = !1,
                m = 0;
              const p = () => {
                  if (A) return;
                  const e = t.currentTime;
                  (c(
                    e,
                    0.012 + 0.02 * Math.random(),
                    1800 + 3600 * Math.random(),
                    3,
                    0.03 + 0.035 * Math.random(),
                  ),
                    Math.random() < 0.3 && c(e + 0.05, 0.01, 4200, 4, 0.025),
                    (m = setTimeout(p, 1400 + 3200 * Math.random())));
                },
                d = (e) =>
                  setTimeout(() => {
                    if (!A) {
                      ((A = !0), clearTimeout(m));
                      for (const e of u)
                        try {
                          e.stop();
                        } catch {}
                      try {
                        t.close?.().catch?.(() => {});
                      } catch {}
                    }
                  }, e);
              return {
                on() {
                  const e = t.currentTime;
                  (c(e, 0.05, 2400, 1.2, 0.5),
                    c(e + 0.07, 0.04, 1800, 1.4, 0.35),
                    l.gain.setTargetAtTime(0.09, e + 0.1, 0.5),
                    o(60, e + 0.08, 0.9, "sawtooth", 0.05, 240),
                    o(15600, e + 0.1, 1.2, "sine", 0.012),
                    o(1760, e + 0.9, 0.05, "square", 0.04),
                    o(1760, e + 1.02, 0.05, "square", 0.04),
                    (m = setTimeout(p, 1800)));
                },
                deny() {
                  const e = t.currentTime + 0.95;
                  (o(330, e, 0.16, "square", 0.045, null, -5),
                    o(247, e + 0.2, 0.3, "square", 0.045, null, 5),
                    c(e + 0.2, 0.06, 1200, 1, 0.08));
                },
                chirp() {
                  const e = t.currentTime;
                  (o(1320, e, 0.06, "sine", 0.04),
                    o(1980, e + 0.07, 0.08, "sine", 0.035));
                },
                buzz() {
                  const e = t.currentTime;
                  (o(140, e, 0.18, "sawtooth", 0.05, 120),
                    c(e, 0.12, 900, 1, 0.12));
                },
                off() {
                  const e = t.currentTime;
                  (l.gain.setTargetAtTime(0, e, 0.05),
                    o(900, e, 0.32, "sine", 0.05, 40),
                    c(e + 0.02, 0.08, 3e3, 0.8, 0.3),
                    d(700));
                },
                press(e) {
                  const n = t.currentTime,
                    a = f[Math.min(3, e - 1)];
                  (c(n, 0.025, 3200, 2, 0.25),
                    o(a, n, 0.22, "square", 0.06, null, -6),
                    o(a, n, 0.22, "square", 0.06, null, 7),
                    o(2 * a, n + 0.01, 0.09, "sine", 0.05));
                },
                pass() {
                  const e = t.currentTime;
                  (l.gain.setTargetAtTime(0, e + 0.2, 0.25),
                    [659.25, 830.61, 987.77].forEach((t, n) =>
                      o(t, e + 0.06 + 0.11 * n, 0.34, "triangle", 0.08),
                    ),
                    c(e + 0.4, 0.7, 900, 0.4, 0.18),
                    d(1500));
                },
                fail() {
                  const e = t.currentTime;
                  (l.gain.setTargetAtTime(0, e, 0.06),
                    o(110, e, 0.6, "sawtooth", 0.11, 55),
                    o(116, e, 0.6, "sawtooth", 0.08, 52),
                    c(e, 0.5, 700, 0.5, 0.5),
                    d(1200));
                },
                stop() {
                  d(0);
                },
              };
            })()),
            a?.on(),
            h(p),
            cancelAnimationFrame(f),
            (f = requestAnimationFrame(E))));
    }),
      document.addEventListener(
        "keydown",
        (e) => {
          !A ||
            "closed" !== o ||
            ("Escape" !== e.key && "Enter" !== e.key) ||
            (e.preventDefault(), y());
        },
        !0,
      ),
      e.scene("s24", {
        owns: () => A,
        submit() {},
        holdDial: () => A,
        holdLever: () => A,
        holdColor: () => A,
        quiet: () => A,
        undo: () => A,
        aim: () => A,
      }));
  })());
