export interface RosterStudent {
  studentCode: string;
  name: string;
  classGroup: string;
}

export const COURSE_CLASS_NAME = 'Vận tải quốc tế (TA)-2-2-26(N08)';

export const OFFICIAL_ROSTER: RosterStudent[] = [
  { studentCode: '24103794', name: 'Dương Minh Anh', classGroup: 'FBE7.24114.1' },
  { studentCode: '24103691', name: 'Lê Phan Anh', classGroup: 'FBE7.24114.1' },
  { studentCode: '24108608', name: 'Nguyễn Tuấn Anh', classGroup: 'FBE7.24114.2' },
  { studentCode: '24103245', name: 'Trần Thị Ngọc Anh', classGroup: 'FBE7.24114.1' },
  { studentCode: '24103184', name: 'Trương Minh Anh', classGroup: 'FBE7.24114.1' },
  { studentCode: '24103343', name: 'Ngô Gia Bảo', classGroup: 'FBE7.24114.1' },
  { studentCode: '24103890', name: 'Nguyễn Thị Bảo Châu', classGroup: 'FBE7.24114.2' },
  { studentCode: '24101458', name: 'Nguyễn Văn Duy', classGroup: 'FBE7.24114.1' },
  { studentCode: '24102914', name: 'Trịnh Đức Duy', classGroup: 'FBE7.24114.1' },
  { studentCode: '24103701', name: 'Vũ Đức Duy', classGroup: 'FBE7.24114.1' },
  { studentCode: '24100874', name: 'Lê Tiến Đạt', classGroup: 'FBE7.24114.1' },
  { studentCode: '24103522', name: 'Nguyễn Tiến Đạt', classGroup: 'FBE7.24114.1' },
  { studentCode: '24103226', name: 'Nguyễn Minh Đức', classGroup: 'FBE7.24114.1' },
  { studentCode: '24103951', name: 'Nguyễn Hương Giang', classGroup: 'FBE7.24114.2' },
  { studentCode: '24106349', name: 'Nguyễn Hương Giang', classGroup: 'FBE7.24114.2' },
  { studentCode: '24104367', name: 'Trung Vũ Hải', classGroup: 'FBE7.24114.2' },
  { studentCode: '24107625', name: 'Đặng Ngọc Hân', classGroup: 'FBE7.24114.2' },
  { studentCode: '24103295', name: 'Bùi Thị Thanh Hiền', classGroup: 'FBE7.24114.1' },
  { studentCode: '24104085', name: 'Lê Minh Hiền', classGroup: 'FBE7.24114.2' },
  { studentCode: '24100310', name: 'Điêu Trung Hiếu', classGroup: 'FBE7.24114.1' },
  { studentCode: '24102413', name: 'Nguyễn Minh Hiếu', classGroup: 'FBE7.24114.1' },
  { studentCode: '24103957', name: 'Nguyễn Tiến Hiếu', classGroup: 'FBE7.24114.2' },
  { studentCode: '24103886', name: 'Nguyễn Thị Ngọc Huyền', classGroup: 'FBE7.24114.2' },
  { studentCode: '24101008', name: 'Trần Anh Khoa', classGroup: 'FBE7.24114.1' },
  { studentCode: '24104173', name: 'Phạm Khánh Ly', classGroup: 'FBE7.24114.2' },
  { studentCode: '24102970', name: 'Vương Thị Cẩm Ly', classGroup: 'FBE7.24114.1' },
  { studentCode: '24104134', name: 'Lý Đức Minh', classGroup: 'FBE7.24114.2' },
  { studentCode: '24103595', name: 'Vũ Phúc Lê Nguyên', classGroup: 'FBE7.24114.1' },
  { studentCode: '24105029', name: 'Đặng Yến Nhi', classGroup: 'FBE7.24114.2' },
  { studentCode: '24104254', name: 'Nguyễn Danh Phong', classGroup: 'FBE7.24114.2' },
  { studentCode: '24103938', name: 'Nguyễn Minh Quang', classGroup: 'FBE7.24114.2' },
  { studentCode: '24104426', name: 'Chử Ngọc Tú Quyên', classGroup: 'FBE7.24114.2' },
  { studentCode: '24103431', name: 'Nguyễn Dương Phú Quỳnh', classGroup: 'FBE7.24114.1' },
  { studentCode: '24103538', name: 'Phan Ngọc Hoàng Sơn', classGroup: 'FBE7.24114.1' },
  { studentCode: '24102886', name: 'Trần Thế Thành', classGroup: 'FBE7.24114.1' },
  { studentCode: '24107979', name: 'Nguyễn Minh Thuý', classGroup: 'FBE7.24114.2' },
  { studentCode: '24105691', name: 'Lê Quỳnh Trang', classGroup: 'FBE7.24114.2' },
  { studentCode: '24103373', name: 'Nguyễn Phú Trọng', classGroup: 'FBE7.24114.1' },
  { studentCode: '24107966', name: 'Nguyễn Thị Ánh Tuyết', classGroup: 'FBE7.24114.2' },
  { studentCode: '24104198', name: 'Lê Đắc Đình Văn', classGroup: 'FBE7.24114.2' },
];

export function foldVietnameseForMatch(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}
