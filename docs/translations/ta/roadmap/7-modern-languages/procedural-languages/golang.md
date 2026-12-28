#### Go

<img width="200" alt="Golang" src="https://github.com/user-attachments/assets/1c78d6d8-2e94-4362-8eaa-a77140415d78" />

[Go](https://en.wikipedia.org/wiki/Go_(programming_language)) எளிமையாகவும் வேகமாக compile ஆகும் வகையிலும் Google-இல் உருவாக்கப்பட்டது. Network programming-இல் [concurrency](https://en.wikipedia.org/wiki/Concurrent_computing) வசதி முக்கியமானது. உதாரணமாக ஒரு connection data வருவதற்காகக் காத்திருக்கும்போது மற்ற connections-இன் requests-ஐக் கையாள வேண்டியிருக்கலாம். [Goroutines](https://en.wikipedia.org/wiki/Go_(programming_language)#Concurrency:_goroutines_and_channels) மூலம் இந்தப் பணிகள் ஒன்றை ஒன்று முழுமையாக முடிக்கும் வரை காத்திருக்காமல் முன்னேறலாம். Channels மூலம் அவற்றுக்கு இடையில் data அனுப்பலாம். Go garbage collection கொண்ட runtime-ஐப் பயன்படுத்துகிறது.

> Garbage collector காரணமாக இங்குள்ள சில systems languages-ஐ விட Go-இல் memory மீது நேரடி control குறைவு. ஆனாலும் servers, cloud infrastructure, networking tools போன்ற systems உருவாக்கப் பரவலாகப் பயன்படுவதால் இந்த வழிகாட்டியில் சேர்க்கப்பட்டுள்ளது.

**Resources**

- **[Go Wiki](https://go.dev/wiki/Learn)**
