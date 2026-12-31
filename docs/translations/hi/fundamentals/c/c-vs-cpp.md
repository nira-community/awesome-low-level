### Low-Level Programming में C vs C++

A classic example is `int *p = malloc(n);`, which is perfectly fine in C but an error in C++. `void *` doesn't convert to other pointer types implicitly, and you need an :

जैसा कि Stroustrup बताते हैं, modern C और C++ को [sibling languages](https://www.stroustrup.com/siblings_short.pdf#:~:text=C%2B%2B%20is%20a%20descendant%20of%20K%26R%20C.,%2B%20%2B%209%208%20C%208%209) के रूप में देखा जाता है, जैसे दोनो भाई-बहन हो। हालाँकि, दोनों की शुरुआत [K&R C](https://en.wikipedia.org/wiki/The_C_Programming_Language) से हुई थी, लेकिन इनका विकास स्वतंत्र रूप से हुआ है। जैसे C ने केवल C99 और C11 को अपना लिया मगर C++ ने नहीं । इसी वजह से आपको दोनों languages में एक ही code को compile करते समय कुछ अंतर देखने को मिलते हैं।

इसका एक जाना-पहचाना उदाहरण `int *p = malloc(n);` है, जो C में बिल्कुल सही है, लेकिन C++ में error देता है। C++ मे `void *` अपने आप दूसरे pointer types में convert नहीं होता, इसलिए आपको एक [explicit cast](https://en.wikipedia.org/wiki/Type_conversion) की जरुरत होती है:

```c
// Valid C, but a compile error in C++
int *p = malloc(10 * sizeof(int));
```

```cpp
// What C++ requires (though in real C++ you'd normally use std::vector or new)
int *p = static_cast<int *>(malloc(10 * sizeof(int)));
```

तो फिर Low-Level Programming सीखने के लिए अक्सर C को पहली language के रूप में क्यों देखा  जाता है? इसकी जवाब ये है कि program लिखते समय आपको किन चीज़ों को खुद handle करना पड़ता है, न कि इस बात से कि कौन-सी language पहले आई थी।

- C आपको pointers के माध्यम से Memory तक का सिधा रास्ता देती है। Dynamically allocated memory के मामले में आमतौर पर उसे allocate और release करने की ज़िम्मेदारी आपकी होती है। देखा जाए तो C, माई दुसरी भाषाओ की तुलना माई बहुत कम features, है । जब आप सीख रहे होते हैं कि objects Memory में किस तरह व्यवस्थित होते हैं, कितने समय तक valid रहते हैं और data किस तरह represent किया जाता है, तब आप इन concepts पर ध्यान केंद्रित कर सकते हैं। आपको इसके साथ बड़ी संख्या में language features सीखने की ज़रूरत नहीं पड़ती। यह अनुभव बाद में यह समझने में उपयोगी होता है कि abstraction आपके लिए पर्दे के पीछे क्या काम कर रहा है।

- **C++** C की कई low-level capabilities पर आधारित है और resource lifetimes को manage करने के लिए [classes](https://en.wikipedia.org/wiki/Class_(computer_programming)), [templates](https://en.wikipedia.org/wiki/Template_(C++)) और RAI[RAII](https://en.wikipedia.org/wiki/Resource_acquisition_is_initialization) जैसी सुविधाएँ प्रदान करता है। इसके अलावा, इसमें एक अधिक बड़ी [standard library](https://en.wikipedia.org/wiki/Standard_library) भी है।

  इसका यह मतलब बिलकुल नहीं है कि C++ का उपयोग करने पर आपको वह control छोड़ना पड़ता है जो C में उपलब्ध होता है । आप program के एक हिस्से में abstraction का उपयोग कर सकते हैं और दूसरे हिस्से में सीधे Memory के साथ काम कर सकते हैं। यह समझना सही है कि कोई particular abstraction क्या करता है और क्या उसकी कोई कीमत (cost) है। इसके बाद ही आप तय करें कि वह आपके मौजूदा problem के लिए उपयुक्त है या नहीं।


व्यावहारिक रूप से, आप किसी भी language से शुरुआत कर सकते हैं। पहले C सीखना कोई अनिवार्यता नहीं है। इनमें से कौन-सी language बेहतर है, यह काफी हद तक इस बात पर निर्भर करता है कि आप उसका उपयोग किस काम के लिए करना चाहते हैं।

यदि आपकी रुचि किसी game engine या ऐसे दूसरे project में है जो पहले से C++ का उपयोग करता है, तो अपना समय सीधे C++ सीखने में लगाना अधिक उपयोगी होगा । बस एसा ना सोचे की Memory, pointers, data layout और programs-system interaction, का ध्यान language खुद रख लेगा ।

हो सकता है कि आप C से शुरुआत करना पसंद करें, क्योंकि इन concepts से परिचित होते समय आपको आम तौर पे कम language features पढ़ना पड़ता है। वहाँ आप जो कुछ भी सीखेंगे, उसका बड़ा हिस्सा C++ की सुविधाओं को सीखते समय भी उपयोगी रहेगा। आप कौन-सी language पहले सीखते हैं, उससे अधिक महत्वपूर्ण वे concepts हैं जिन्हें आप समझते हैं।

