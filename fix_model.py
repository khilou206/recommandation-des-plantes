import pandas as pd
from sklearn.ensemble import RandomForestClassifier
import pickle

# 1. تحميل البيانات من الملف الموجود عندك
try:
    data = pd.read_csv('Crop_recommendation.csv')
    print("✅ تم تحميل البيانات بنجاح.")
    
    # 2. تجهيز البيانات
    X = data.drop('label', axis=1)
    y = data['label']

    # 3. تدريب النموذج (نفس الإعدادات في كودك)
    clf = RandomForestClassifier(n_estimators=100, random_state=0)
    clf.fit(X, y)
    print("✅ تم تدريب النموذج بنجاح.")

    # 4. حفظ النموذج ليكون متوافقاً مع إصدارك الحالي
    with open('modele.pkl', 'wb') as f:
        pickle.dump(clf, f)
    print("✅ تم حفظ الملف modele.pkl بنجاح. يمكنك الآن تشغيل app.py")

except Exception as e:
    print(f"❌ حدث خطأ: {e}")