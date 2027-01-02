### AI Tools का इस्तेमाल:

जब आप debugging कर रहे हों, तो कोई AI tool ऐसा code suggest कर सकता है जो देखने में सही लगेगा । लेकिन पहले थोड़ा समय निकालकर ऐसा सबसे छोटा input ढूँढें जो उस problem पे चलेगा और फिर उस input- से यह समझने की कोशिश करें कि program में गलती कहाँ हो रही है। इससे आपके पास एक ठोस उदाहरण होगा, जिसके आधार पर आप AI tool की explanation को check कर सकते हैं।

आप किसी AI tool से error message समझाने, किसी concept को दूसरे तरीके से समझाने या documentation ढूँढने में मदद माँग सकते हैं। अगर उसका answer किसी [API](https://en.wikipedia.org/wiki/API), language standard या platform की किसी खास detail पर निर्भर करता है, तो संबंधित documentation ज़रूर check करें।

जब आपको कोई AI-उत्तर मिले, तो यह समझने की कोशिश करें कि उससे program का behavior क्यों बदलता है और उसे अपने code पर test करें। अगर आप debugging की practice करना चाहते हैं, तो AI से सिर्फ एक hint माँगें और उसका इस्तेमाल करके problem को खुद से हल करें।

C में ऐसा हो सकता है कि code compile हो जाए और expected output भी आजाए , लेकिन फिर भी वह memory का गलत इस्तेमाल कर सकता है । Generated code को [How to Stay Safe in C](../fundamentals/c/safety.md) में बताए गए warnings और sanitizers के साथ test करें। जिन functions से आप परिचित नहीं हैं, उनके लिए [documentation](reading-documentation-and-source-code.md) check करें और एक छोटा example चलाकर देखें कि उसका हर हिस्सा कैसे काम करता है।