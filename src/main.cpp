#include "CS_5000.h"

#include <QApplication>
#pragma comment(lib, "user32.lib")

int main(int argc, char *argv[])
{
    QApplication a(argc, argv);
    CS_5000 w;
    w.show();
    return a.exec();
}