### समस्याओं से बाहर निकलना (Getting Unstuck)

मान लीजिए कोई function गलत value return कर रहा है। तौ उसके implementation को देखने से पहले यह check करें कि उसे और कौन-से arguments मिले थे। अगर उनमें से कोई argument पहले से ही गलत है, तो आपको पता चल जाएगा कि program में समस्या किधर है ।

समस्या को एक खास input और जितने कम हो सके उतने code के साथ फिर से लिखने कि कोशिश करें, इसे **reproduce** करना कहते है । Program के बाकी गैर-ज़रूरी हिस्सों को हटाने से यह समझना आसान हो जाता है कि bug किस वजह से आ रहा था । Debugger की मदद से आप उस समय pointers, arguments और दूसरी values को inspect कर सकते हैं जहाँ कुछ गलत हो रहा है। [Building and Debugging C Programs](../roadmap/build-and-debug-c.md) में बताया गया है कि इसकी शुरुआत कैसे करें।

जब आप किसी से मदद माँगें, तो बताएं कि आप क्या करना चाहते थे, आपको क्या result मिलने की उम्मीद थी और वास्तव में क्या हुआ। साथ में relevant build settings, error messages और एक छोटा example दें जिसे कोई दूसरा व्यक्ति भी run कर सके। उस example को तैयार करते समय ही आपको bug की वजह समझ आ सकती है। अगर कोई आपको fix सुझाता है, तो उसे उसी input के साथ test करें और समझने की कोशिश करें कि behavior क्यों बदल गया।

**Resources**

- **[A Debugging Manifesto](https://jvns.ca/blog/2022/12/08/a-debugging-manifesto/)**
- **[Debugging and Profiling](https://missing.csail.mit.edu/2026/debugging-profiling/)**
- **[How to Create a Minimal, Reproducible Example](https://stackoverflow.com/help/minimal-reproducible-example)**
