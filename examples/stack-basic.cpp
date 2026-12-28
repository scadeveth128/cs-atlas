#include <iostream>
#include <string>
#include <vector>
bool valid(const std::string& text) {
    std::vector<char> open;
    for (char ch : text) {
        if (ch=='(' || ch=='[') open.push_back(ch);
        else if (ch==')' || ch==']') {
            // 空栈没有 back()，不能先取出再判断。
            if (open.empty()) return false;
            char expected = ch==')' ? '(' : '[';
            if (open.back()!=expected) return false;
            open.pop_back(); // 只有匹配成功才抵消
        }
    }
    return open.empty(); // 仍有左括号也不合法
}
int main() {
    for (auto text : {"([x])","([)]","(","","]"})
        std::cout << valid(text) << ' ';
}
