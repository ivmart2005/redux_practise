import os
from pathlib import Path

def find_project_files(src_path):
    """Находит файлы проекта в папках Redux-структуры"""
    project_files = []
    
    # Список папок, которые мы хотим сканировать внутри src
    target_dirs = [
        'app',        # store.ts
        'features',   # слайсы, редьюсеры, типы
        'components'  # если появятся общие компоненты
    ]
    
    # 1. Сначала берем файлы из корня src (App.tsx, main.tsx)
    for file in os.listdir(src_path):
        if file.endswith(('.tsx', '.ts', '.css')):
            full_path = src_path / file
            if full_path.is_file():
                project_files.append(full_path)

    # 2. Сканируем вложенные папки
    for dir_name in target_dirs:
        full_dir_path = src_path / dir_name
        if not full_dir_path.exists() or not full_dir_path.is_dir():
            continue
            
        print(f"📁 Сканирую: src/{dir_name}/")
        for root, _, files in os.walk(full_dir_path):
            for file in files:
                if file.endswith(('.ts', '.tsx', '.css')):
                    project_files.append(Path(root) / file)
    
    return project_files

def export_files_to_txt(files, output_file):
    """Сохраняет код файлов в один текстовый документ"""
    with open(output_file, 'w', encoding='utf-8') as outfile:
        for file_path in files:
            try:
                # Относительный путь от корня проекта (на уровень выше src)
                rel_path = file_path.relative_to(file_path.parents[2]) 
                
                outfile.write(f"Файл: {rel_path}\n")
                outfile.write("=" * 80 + "\n")
                
                with open(file_path, 'r', encoding='utf-8') as infile:
                    content = infile.read()
                    outfile.write(content)
                
                outfile.write("\n" + "-" * 80 + "\n\n")
                
            except Exception as e:
                outfile.write(f"❌ Ошибка чтения {file_path}: {str(e)}\n")

def main():
    # Скрипт должен лежать в корне проекта, а не в src
    # Или мы просто находим папку src рядом
    project_root = Path.cwd()
    src_dir = project_root / 'src'

    if not src_dir.exists():
        print(f"❌ Папка src не найдена в {project_root}")
        print("Положи скрипт в корень проекта (рядом с папкой src)")
        return

    print("🔍 Собираю код проекта магазина...")
    
    all_files = find_project_files(src_dir)
    
    if not all_files:
        print("❌ Файлы не найдены! Проверь расширения или структуру.")
        return
    
    all_files.sort()
    output_file = "current_shop_code.txt"
    
    print(f"📊 Найдено файлов: {len(all_files)}")
    print(f"💾 Сохраняю всё в: {output_file}")
    
    export_files_to_txt(all_files, output_file)
    print("\n✅ Готово! Можешь копировать файл.")

if __name__ == "__main__":
    main()