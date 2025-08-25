class user{
    constructor(name, age, email){
        this.name = name;
        this.age = age;
        this.email = email;
    }
    viewData(){
        console.log(`Name: ${this.name}, Age: ${this.age}, Email: ${this.email}`);
    }   
}
class admin extends user{
    constructor(name, age, email, role){
        super(name, age, email);
        this.role = role;
    }
    editData(name, age, email, role){
        this.name = name;
        this.age = age;
        this.email = email;
        this.role = role;
    }
}
let user1 = new user("Karan", 21, "karan@example.com");
user1.viewData();
let user2 = new user("Arjun", 22, "arjun@example.com");
user2.viewData();
let admin1 = new admin("Admin", 30, "admin@example.com", 160);
admin1.viewData();
admin1.editData("Super Admin", 35, "superadmin@example.com", 180);