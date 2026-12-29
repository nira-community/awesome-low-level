### C आपसे क्या अपेक्षा करता है?

कई higher-level languages में आपको शायद इस बात की कभी चिंता नहीं करनी पड़ी होगी कि किसी particular memory allocation का lifetime कितना है या कोई Pointer अभी भी सही Memory को refer कर रहा है या नहीं। लेकिन C में programming करते समय इन चीज़ों की ज़िम्मेदारी काफी हद तक आपकी होती है। यदि आप सावधानी नहीं हैं, तो आपको [invalid memory access](https://en.wikipedia.org/wiki/Segmentation_fault), [buffer overflows](https://en.wikipedia.org/wiki/Buffer_overflow), [memory leaks](https://en.wikipedia.org/wiki/Memory_leak), [undefined behavior](https://en.wikipedia.org/wiki/Undefined_behavior) और [pointer-related bugs](https://en.wikipedia.org/wiki/Stale_pointer_bug) जैसी समस्याओं का सामना करना पड़ सकता है।

Array की सीमा (bounds) से बाहर किसी element को access करना इसका एक उदाहरण है, कि ऐसी गलतियाँ कितनी आसानी से हो सकती हैं:

```c
int numbers[3] = {10, 20, 30};

for (int i = 0; i <= 3; i++) {   // bug: should be i < 3
    printf("%d\n", numbers[i]);  // numbers[3] is outside the array
}
```

> **क्या गलत है:** हमने तीन elements का एक Array बनाया है, जिसका मतलब है कि इसके valid indexes 0, 1 और 2 हैं। Loop के आखिरी iteration में `i` की value 3 होती है, इसलिए हम `numbers[3]` को access करने की कोशिश करते हैं, जो Array की सीमा से बाहर है। C इस बात की guarantee नहीं देता कि ऐसा होने पर आपको कोई error मिलेगा।
>
> चूँकि `number[3]` को access करना एक `undefined, behavior` होता हे, हमे नहीं पत्ता की इसका result क्या आयेगा, वो program garbage value print कर सकता है, crash हो सकता है या एक दिन सही काम करेगा और अगले दिन malfunction हो जायेगा। Higher-level languages आमतौर पर ऐसी गलती को पकड़कर एक [exception](https://en.wikipedia.org/wiki/Exception_handling) throw करती हैं, जबकि C आपसे उम्मीद करता है कि आप इसे सही तरीके से handle करेंगे।

इस तरह की गलती SEI CERT C Coding Standard में भी शामिल है, जिसमें safer C code लिखने के लिए guidelines का एक set दिया गया है। निम्नलिखित article बताता है कि out-of-bounds access कैसे हो सकता है और इससे कैसे बचाया जा सकता है:

- **[SEI CERT C: ARR30-C. Do not form or use out-of-bounds pointers or array subscripts](https://cmu-sei.github.io/secure-coding-standards/sei-cert-c-coding-standard/rules/arrays-arr/arr30-c/#ARR30C.Donotformoruseoutofboundspointersorarraysubscripts-ImproperScaling)**