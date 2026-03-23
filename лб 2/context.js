function callWithContext(obj, callback) {
    callback.call(obj);
}

const person = {
    name: "John",
    age: 25
};

function birthday() {
    const date = new Date().toDateString();
    console.log(`Today is ${date}! Happy birthday ${this.name}`);
}

callWithContext(person, birthday);



function introduce(city, country) {
    console.log(`${this.name} from ${city}, ${country}`);
}

const user = { name: "Anna" };

introduce.call(user, "Kyiv", "Ukraine");
introduce.apply(user, ["Lviv", "Ukraine"]);

const boundFunc = introduce.bind(user);
boundFunc("Odessa", "Ukraine");