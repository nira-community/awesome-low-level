#### Go

<img width="200" alt="Golang" src="https://github.com/user-attachments/assets/1c78d6d8-2e94-4362-8eaa-a77140415d78" />

எளிமையாகவும் வேகமாக compile ஆகும் விதத்திலும் Google உருவாக்கிய மொழிதான் [Go](https://en.wikipedia.org/wiki/Go_(programming_language)). Network programming-இல் [concurrency](https://en.wikipedia.org/wiki/Concurrent_computing) மிகவும் முக்கியம். உதாரணமாக, ஒரு connection-இல் data வரும் வரை காத்திருக்கும்போது, மற்ற connections-இன் requests-ஐயும் சேர்த்தே கையாள நேரிடலாம். [Goroutines](https://en.wikipedia.org/wiki/Go_(programming_language)#Concurrency:_goroutines_and_channels) மூலம் இந்தப் பணிகள் ஒன்றோடொன்று முழுமையாக முடியும் வரை காத்திருக்காமல் முன்னேறலாம்; channels வழியாக அவற்றுக்கிடையே data அனுப்பலாம். Go garbage collection கொண்ட runtime-ஐப் பயன்படுத்துகிறது.

> Garbage collector இருப்பதால், இங்குள்ள மற்ற சில systems languages-ஐ விட Go-இல் memory மீது நேரடி control குறைவுதான். ஆனாலும் servers, cloud infrastructure, networking tools போன்ற systems உருவாக்க இது பரவலாகப் பயன்படுவதால், இந்த வழிகாட்டியில் சேர்த்துள்ளோம்.

**Resources**

- **[Go Wiki](https://go.dev/wiki/Learn)**
