/********************************************************************************
** Form generated from reading UI file 'CS_5000.ui'
**
** Created by: Qt User Interface Compiler version 6.11.0
**
** WARNING! All changes made in this file will be lost when recompiling UI file!
********************************************************************************/

#ifndef UI_CS_5000_H
#define UI_CS_5000_H

#include <QtCore/QVariant>
#include <QtWidgets/QApplication>
#include <QtWidgets/QMainWindow>
#include <QtWidgets/QMenuBar>
#include <QtWidgets/QStatusBar>
#include <QtWidgets/QWidget>

QT_BEGIN_NAMESPACE

class Ui_CS_5000
{
public:
    QWidget *centralwidget;
    QMenuBar *menubar;
    QStatusBar *statusbar;

    void setupUi(QMainWindow *CS_5000)
    {
        if (CS_5000->objectName().isEmpty())
            CS_5000->setObjectName("CS_5000");
        CS_5000->resize(800, 600);
        centralwidget = new QWidget(CS_5000);
        centralwidget->setObjectName("centralwidget");
        CS_5000->setCentralWidget(centralwidget);
        menubar = new QMenuBar(CS_5000);
        menubar->setObjectName("menubar");
        CS_5000->setMenuBar(menubar);
        statusbar = new QStatusBar(CS_5000);
        statusbar->setObjectName("statusbar");
        CS_5000->setStatusBar(statusbar);

        retranslateUi(CS_5000);

        QMetaObject::connectSlotsByName(CS_5000);
    } // setupUi

    void retranslateUi(QMainWindow *CS_5000)
    {
        CS_5000->setWindowTitle(QCoreApplication::translate("CS_5000", "CS_5000", nullptr));
    } // retranslateUi

};

namespace Ui {
    class CS_5000: public Ui_CS_5000 {};
} // namespace Ui

QT_END_NAMESPACE

#endif // UI_CS_5000_H
