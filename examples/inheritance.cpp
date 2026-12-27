#include <iostream>
class Character {
    int hp;
public:
    explicit Character(int h):hp(h){ std::cout<<"base "<<hp<<'\n'; }
    int health() const { return hp; }
};
class Archer: public Character {
    int arrows;
public:
    Archer(int h,int n):Character(h),arrows(n){
        std::cout<<"archer "<<arrows<<'\n';
    }
    int count() const { return arrows; }
};
int main(){
    Archer a{100,6};
    const Character& ref=a;
    Character copy=a; // 有意演示切片
    std::cout<<ref.health()<<' '<<copy.health()<<' '<<a.count()<<'\n';
}
