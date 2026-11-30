class Mobile{
    private price:number=0;

    setPrice(price:number): void{
        if(price >=0){
            this.price=price;
        }
    }
    getPrice():number{
        return this.price;
    }
}
let m1=new Mobile();
m1.setPrice(25000);
console.log(m1.getPrice());