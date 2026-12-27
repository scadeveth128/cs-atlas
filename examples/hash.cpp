#include <algorithm>
#include <cassert>
#include <iostream>
#include <utility>
#include <vector>

// 教学用整数集合：拉链法、完整键比较、基于装载因子的重散列。
class HashSet {
    std::vector<std::vector<int>> buckets{7};
    std::size_t count=0;

    std::size_t index(int key) const {
        // 教学规模下桶数可用 int 表示。修正 C++ 负数取余为合法下标。
        const int m=static_cast<int>(buckets.size());
        return static_cast<std::size_t>((key % m + m) % m);
    }

    void grow() {
        auto old=std::move(buckets);
        buckets=std::vector<std::vector<int>>(2*old.size()+1);
        // 新桶数意味着旧桶号失效：每个键必须重新计算位置。
        for (const auto& chain:old)
            for (int key:chain) buckets[index(key)].push_back(key);
        // count 不变：只改存储布局，并未新增键。
    }

public:
    bool contains(int key) const {
        const auto& chain=buckets[index(key)];
        return std::find(chain.begin(),chain.end(),key)!=chain.end();
    }

    bool insert(int key) {
        if (contains(key)) return false; // 重复键不增计数，也不用扩容
        // 用整数比较 (count+1)/m > 0.7，教学规模下乘法不会溢出。
        if (10*(count+1)>7*buckets.size()) grow();
        buckets[index(key)].push_back(key);
        ++count;
        return true;
    }

    bool erase(int key) {
        auto& chain=buckets[index(key)];
        auto it=std::find(chain.begin(),chain.end(),key);
        if (it==chain.end()) return false;
        chain.erase(it);
        --count;
        return true;
    }

    std::size_t size() const { return count; }
    std::size_t bucket_count() const { return buckets.size(); }
};

int main() {
    HashSet s;
    for (int key:{10,17,24,3,20}) {
        bool inserted=s.insert(key);
        assert(inserted);
    }
    assert(s.size()==5 && s.bucket_count()==15);
    bool duplicate=s.insert(17);
    assert(!duplicate); // 重复键
    assert(!s.contains(31)); // 未注册玩家
    std::cout << "size=" << s.size() << " buckets=" << s.bucket_count() << '\n';
    assert(s.contains(10) && s.contains(24));
    bool erased=s.erase(17);
    assert(erased && !s.contains(17));
    bool missing=s.erase(17);
    assert(!missing);
    bool negative=s.insert(-1);
    assert(negative);
    assert(s.contains(-1) && s.size()==5);
    std::cout << "find 24: " << s.contains(24) << '\n';
    std::cout << "find 17: " << s.contains(17) << '\n';
    std::cout << "find -1: " << s.contains(-1) << "\nOK\n";
}
