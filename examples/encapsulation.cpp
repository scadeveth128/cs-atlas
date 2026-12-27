#include <iostream>
class Wallet {
    int coins=0;
public:
    bool deposit(int n){
        if(n<0 || n>1000-coins) return false; // 先查可用额度
        coins+=n;
        return true;
    }
    bool spend(int n){
        if(n<0 || n>coins) return false;
        coins-=n;
        return true;
    }
    int balance() const { return coins; }
};
int main(){
    Wallet w;
    std::cout<<w.deposit(80)<<' '<<w.spend(30)<<' '
             <<w.spend(60)<<' '<<w.deposit(-2)<<'\n';
    std::cout<<w.balance()<<'\n';
}
