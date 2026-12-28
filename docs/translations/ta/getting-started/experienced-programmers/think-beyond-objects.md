#### Objects-ஐ தாண்டி யோசிங்க

நீங்க பெரும்பாலும் [object-oriented programming](https://en.wikipedia.org/wiki/Object-oriented_programming)-ஐப் பயன்படுத்தி programs எழுதியிருந்தால், ஒரு problem-ஐப் பொருட்களின் அடிப்படையில் சிந்திக்கப் பழகியிருக்கலாம். low-level programming-இல், நீங்க அடிக்கடி கருத்தில் கொள்ள வேண்டிய செயலாக்கத்தின் பிற அம்சங்கள் உள்ளன. memory-இல் data எப்படி அமைக்கப்பட்டுள்ளது? data எவ்வளவு காலம் வாழ வேண்டும்? நீங்க program-இன் [control flow](https://en.wikipedia.org/wiki/Control_flow)-இல் செல்லும்போது அதற்கு என்ன நேர்கிறது? problem-ஐப் பொறுத்து, program-ஐ கட்டமைக்க வேறு வழிகள் இருக்கலாம். அவை இந்த விஷயங்களைக் கையாள்வதை எளிதாக்குவதுடன், ஒரு abstraction-இன் செலவைப் புரிந்துகொள்வதையும் எளிதாக்கும்.

பிரச்சினையைப் பொறுத்து, நீங்க அதுக்குப் பதிலாக [procedural](https://en.wikipedia.org/wiki/Procedural_programming), [functional](https://en.wikipedia.org/wiki/Functional_programming), அல்லது [data-oriented](https://en.wikipedia.org/wiki/Data-driven_programming) programming நுட்பங்களைப் பயன்படுத்தலாம்.

இதே பணி, Javaவில் பொருள் சார்ந்த பாணியிலும், C-இல் செயல்முறை சார்ந்த பாணியிலும் எழுதப்பட்டுள்ளது.

**Java:**

```java
class Player {
    int health;

    void takeDamage(int damage) {
        health -= damage;
    }
}

Player player = new Player();
player.health = 100;

player.takeDamage(20);
```

**C:**

```c
struct Player {
    int health;
};

void take_damage(struct Player *player, int damage) {
    player->health -= damage;
}

int main(void) {
    struct Player player = {100};
    take_damage(&player, 20);
    printf("%d\n", player.health);

    return 0;
}
```

> **C ஏன் இப்படி எழுதப்பட்டுள்ளது?** C-இல் வகுப்புகள் அல்லது முறைகள் எதுவும் இல்லை. ஒரு [`struct`](https://en.wikipedia.org/wiki/Struct_(C_programming_language)), data-ஐக் குழுவாக்குகிறது, மேலும் நடத்தை அந்த data-இலிருந்து பிரிக்கப்பட்டு, சாதாரண functions-இல் அமைந்துள்ளது.
>
> `take_damage`, struct-இன் முகவரியான `&player`-ஐப் பெறுகிறது என்பதைக் கவனிங்க. C, [by value](https://en.wikipedia.org/wiki/Evaluation_strategy#Call_by_value) arguments-ஐக் கடத்துகிறது, எனவே pointer இல்லாமல், function ஒரு நகலை மட்டுமே பெறும், மேலும் அசல் `health` பாதிக்கப்படாமல் இருக்கும்.

`main`-இல் இருக்கும் கட்டமைப்பைத் தனியாக ஒரு பிரதியை உருவாக்குவதற்குப் பதிலாக, pointer-ஐ function-க்கு அனுப்புவதன் மூலம் அதை மாற்றியமைக்க முடிகிறது. இந்த எடுத்துக்காட்டில், data-இலிருந்து செயல்பாட்டைப் பிரித்து வைத்திருப்பது பயனுள்ளதாக இருக்கு. function-இன் arguments, அது எந்த data-இல் செயல்படுகிறது என்பதையும், அந்த data-இன் நகலை நாம கொடுக்க வேண்டுமா அல்லது அசல் பொருளுக்கான அணுகலை வழங்க வேண்டுமா என்பதையும் காட்டுகின்றன. data-இன் பெரிய அளவுகளில், program-இன் நடத்தை மற்றும் performance ஆகிய இரண்டிற்குமே இதுபோன்ற முடிவுகள் முக்கியமானதாக இருக்கலாம்.

> OOP என்பது அவசியமாக மோசமானதோ அல்லது தவிர்க்கப்பட வேண்டியதோ அல்ல. இது C++-ல், குறிப்பா விளையாட்டு மேம்பாடு, graphics, உருவகப்படுத்துதல்கள் மற்றும் பெரிய software திட்டங்களில் அதிகமாப் பயன்படுத்தப்படுது. எல்லாப் பிரச்சனைகளுக்கும் இதுவே தீர்வு என்று மட்டும் நினைக்காதீர்கள்.

நீங்க புதிதாக இருந்து தொடங்க வேண்டாம். நீங்க இன்னும் பார்க்காத computer கருத்துக்கள் மற்றும் அடிப்படைகளில் மட்டும் கவனம் செலுத்துங்கள். memory representation, data representation மற்றும் program ஓட்டம் ஆகியவற்றில் நீங்க வசதியாக உணர்ந்தவுடன், மற்ற programming பாணிகளைப் பார்த்து, ஒவ்வொன்றும் எங்கு பொருத்தமாக இருக்கும் என்பதைக் காணலாம்.
