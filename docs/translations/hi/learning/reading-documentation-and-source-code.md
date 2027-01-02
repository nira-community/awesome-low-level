### Documentation और Source Code कैसे पढ़े ?

मान लीजिए आपने किसी file से data पढ़ने के लिए आप `fread` function- का इस्तेमाल करते है और अब आपको पता करना है कि क्या file का अंत हो गया है या नहीं । जिस tutorial में आपने यह function सीखा था, उसमें शायद सिर्फ successful read के बारे में बताया गया हो। Documentation आपको बताता है कि इसका return value क्या count करता है और end-of-file तथा error के बीच अंतर कैसे पहचानना है।

Linux पर इस तरह की जानकारी पाने के लिए **manual pages** एक अच्छी जगह हैं। ` man 2 read ` में ` read ` system call के बारे में बताया गया है, जबकि `man 3 printf` में printf library function के बारे में जानकारी मिलती है। अगर आप किसी खास behavior पर निर्भर कर रहे हैं, तो आप यह भी check करें कि manual page किस platform और version पर लागू होता है।

जब आप यह जानना चाहते हैं कि कोई चीज़ अंदर से कैसे काम करती है, तो Source Code का उपयोग करें । किसी ऐसे function से शुरुआत करें जिसका आपने पहले से इस्तेमाल किया हो। उसके function calls को follow करें और देखें कि वह अपना data कहाँ रखता है और कोई operation fail होने पर क्या करता है। अपनी समझ को देखने के लिए उस function के आसपास एक छोटा program भी लिख सकते हैं।