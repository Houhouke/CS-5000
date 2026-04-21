#include "CS_5000.h"

CS_5000::CS_5000(QWidget* parent)
    : QMainWindow(parent)
    , ui(new Ui_CS_5000)
{
    ui->setupUi(this);
}

CS_5000::~CS_5000()
{
    delete ui; 
}