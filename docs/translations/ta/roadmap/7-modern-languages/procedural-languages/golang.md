#### Go

<img width="200" alt="Golang" src="https://github.com/user-attachments/assets/1c78d6d8-2e94-4362-8eaa-a77140415d78" />

[Go](https://en.wikipedia.org/wiki/Go_(programming_language)) Google-இல் simplicity, fast compilation-ஐ மனதில் வைத்து develop செய்யப்பட்டது. Network programming-இல் குறிப்பாக [concurrency](https://en.wikipedia.org/wiki/Concurrent_computing) support பயன்படும். ஒரு connection-இல் data வரக் காத்திருக்கும் task இருக்கும்போதே மற்ற tasks-க்கு வேலை இருக்கலாம். [Goroutines](https://en.wikipedia.org/wiki/Go_(programming_language)#Concurrency:_goroutines_and_channels) மூலம் tasks concurrently progress ஆகும்; channels வழியாக data அனுப்பிக்கொள்ளலாம். Go-இன் runtime-இல் garbage collection இருக்கிறது.

> Garbage collector இருப்பதால இங்கு இருக்கும் சில languages-ஐ விட Go-இல் low-level control குறைவாக இருக்கும். இருந்தாலும் servers, cloud infrastructure, network tools போன்ற systems உருவாக்கப் பரவலாக பயன்படுகிறது. அதனால் தான் guide-இல் இருக்கிறது.

**Resources**

- **[Go Wiki](https://go.dev/wiki/Learn)**
