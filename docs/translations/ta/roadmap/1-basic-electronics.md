## 1. Basic Electronics

Hardware-உடன் நெருக்கமாக வேலை செய்யும் software எழுதப் போவதால், hardware எப்படிச் செயல்படுகிறது என்பதை ஓரளவு தெரிந்துகொள்வது உதவும். சொந்தமாக processor வடிவமைக்கும் அளவுக்கு electrical engineering படிக்க வேண்டியதில்லை. Bits-ஐ electronic components எப்படி represent செய்கின்றன, அவற்றில் operations எப்படிச் செய்யப்படுகின்றன, அதன் முடிவுகளை எப்படிச் சேமிக்க முடிகிறது என்பதே இப்பகுதியின் நோக்கம்.

Digital circuits-ஐப் படிக்கும்போது [Voltage](https://en.wikipedia.org/wiki/Voltage), [current](https://en.wikipedia.org/wiki/Electric_current) ஆகிய சொற்களைச் சந்திப்பீர்கள். Voltage என்பது இரண்டு இடங்களுக்கு இடையிலான electric potential difference. Current என்பது electric charge-இன் ஓட்டம். Digital circuit குறிப்பிட்ட voltage ranges-ஐ `0`, `1` எனப் பொருள்கொள்கிறது. Transistor-களை electrical signal மூலம் இயக்கப்படும் switches போலப் பயன்படுத்தலாம். அவற்றை வெவ்வேறு முறையில் இணைத்தால் NAND, AND, XOR போன்ற [logic gates](https://en.wikipedia.org/wiki/Logic_gate) உருவாகின்றன. ஒவ்வொரு gate-இன் output அதன் inputs-ஐப் பொறுத்தது.

ஒரு logic gate தனியாகச் சிறிய operation மட்டுமே செய்யக்கூடியது. ஆனால் பல gates-ஐ இணைத்து பயனுள்ள கணக்கீடுகளைச் செய்ய முடியும். உதாரணமாக four-bit adder இரண்டு binary எண்களைக் கூட்டுகிறது. ஒரு bit position-இல் கூட்டலால் carry ஏற்பட்டால் அது அடுத்த position-க்கு அனுப்பப்படுகிறது:

```text
  0010  (2)
+ 0011  (3)
------
  0101  (5)
```

இது [combinational circuit](https://en.wikipedia.org/wiki/Combinational_logic) வகையைச் சேர்ந்தது. அதாவது இப்போது கொடுக்கப்பட்ட inputs மட்டுமே output-ஐத் தீர்மானிக்கின்றன. CPU-இன் [arithmetic logic unit](https://en.wikipedia.org/wiki/Arithmetic_logic_unit) (ALU) இத்தகைய circuits மூலம் arithmetic மற்றும் logical operations செய்கிறது. ஒரு கணக்கீட்டின் result அடுத்த கணக்கீட்டிற்குத் தேவைப்பட்டால், அந்த result-ஐச் சேமிக்கவும் ஒரு இடம் தேவை.

அதற்குப் பயன்படுவது [sequential circuits](https://en.wikipedia.org/wiki/Sequential_logic). இவை தங்களுடைய முந்தைய நிலையை, அதாவது state-ஐச் சேமிக்கக்கூடியவை. ஒரு [flip-flop](https://en.wikipedia.org/wiki/Flip-flop_(electronics)) ஒரு bit-ஐ வைத்திருக்க முடியும்; பல flip-flops-ஐ இணைத்தால் பல bits சேமிக்கும் register உருவாகும். [clock signal](https://en.wikipedia.org/wiki/Clock_signal)-இன் ஒரு edge வரும்போது register ALU-வின் result-ஐச் சேமிக்கலாம். பின்னர் அடுத்த operation அந்த value-ஐ register-இலிருந்து பெற முடியும். இப்படித்தான் ஒரு கணக்கீட்டின் result மற்றொரு கணக்கீட்டில் பயன்படுத்தப்படுகிறது.

அடுத்த பகுதிக்குச் செல்வதற்கு முன் பின்வருவனவற்றைப் புரிந்துகொள்ளுங்கள்:

- Binary எண்கள், அடிப்படை logic gates
- Gates-ஐ இணைத்து adder போன்ற combinational circuits உருவாக்குவது
- Combinational மற்றும் sequential circuits இடையிலான வேறுபாடு, registers மற்றும் clocks

இந்தக் கருத்துகள் [computer fundamentals](2-computer-fundamentals.md), assembly, C ஆகியவற்றைப் படிக்கும்போது மீண்டும் வரும். Nand2Tetris-இன் ஆரம்ப projects மூலம் logic gates, arithmetic, memory ஆகியவற்றைப் புரிந்துகொள்ளலாம். ஆர்வம் இருந்தால் பின்னர் electrical circuits மற்றும் transistor-level design பற்றி மேலும் படிக்கலாம்.

**Resources**

- **[Nand2Tetris](https://www.nand2tetris.org/)**
- **[MIT OpenCourseWare: Circuits & Electronics](https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/)**
