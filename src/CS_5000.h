#pragma once
#include "ui_CS_5000.h"
#include <QMainWindow>

class CS_5000 : public QMainWindow {
    Q_OBJECT
    
public:
    CS_5000(QWidget* parent = nullptr);
    ~CS_5000();

private:
    Ui_CS_5000* ui;
};