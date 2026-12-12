import sys
import glob
from html.parser import HTMLParser

class StrictHTMLValidator(HTMLParser):
    def __init__(self):
        super().__init__()
        self.stack = []
        self.errors = []
        # Void elements that do not require closing tag in HTML5
        self.void_elements = {
            'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input',
            'link', 'meta', 'param', 'source', 'track', 'wbr'
        }

    def handle_starttag(self, tag, attrs):
        if tag.lower() not in self.void_elements:
            self.stack.append((tag.lower(), self.getpos()))

    def handle_endtag(self, tag):
        tag_lower = tag.lower()
        if tag_lower in self.void_elements:
            return
        if not self.stack:
            self.errors.append(f"Thẻ đóng </{tag}> không có thẻ mở tương ứng tại dòng {self.getpos()[0]}")
            return
        last_tag, pos = self.stack.pop()
        if last_tag != tag_lower:
            self.errors.append(f"Thẻ đóng </{tag}> tại dòng {self.getpos()[0]} không khớp với thẻ mở <{last_tag}> tại dòng {pos[0]}")

def check_file(filepath):
    print(f"Kiểm tra file: {filepath}")
    validator = StrictHTMLValidator()
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    try:
        validator.feed(content)
        validator.close()
    except Exception as e:
        print(f"  ❌ Lỗi cú pháp phân tích: {e}")
        return False

    if validator.stack:
        for tag, pos in validator.stack:
            validator.errors.append(f"Thẻ <{tag}> tại dòng {pos[0]} chưa được đóng lại")

    if validator.errors:
        print(f"  ❌ Tìm thấy {len(validator.errors)} lỗi cú pháp:")
        for err in validator.errors[:10]:
            print(f"     - {err}")
        return False
    else:
        print("  ✅ Cú pháp HTML5 hợp lệ 100%! Không có thẻ lệch.")
        return True

def main():
    sys.stdout.reconfigure(encoding='utf-8')
    files = glob.glob(r'presentation/view/*.html')
    all_ok = True
    for f in sorted(files):
        ok = check_file(f)
        if not ok:
            all_ok = False
    if all_ok:
        print("\n🎉 TẤT CẢ CÁC FILE HTML ĐỀU ĐẠT TIÊU CHUẨN XUẤT SẮC!")
    else:
        print("\n⚠️ VẪN CÒN LỖI CẦN SỬA CHỮA.")
        sys.exit(1)

if __name__ == '__main__':
    main()
