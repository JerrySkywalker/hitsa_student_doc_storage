/// 学生档案数据模型
class Student {
  final int? id;
  final String studentId;
  final String name;
  final String idNumber;
  final String archiveStatus;
  final String bachelorStatus;
  final String masterStatus;
  final String doctorStatus;
  final String workMaterialStatus;
  final String partyMaterialStatus;
  final String politicalStatus;
  final String ccpMaterialStatus;
  final String hrCorrectionRemark;
  final String partyCorrectionRemark;
  final String applyPartyDate;
  final String activistDate;
  final String developmentObjectDate;
  final String joinPartyDate;

  Student({
    this.id,
    required this.studentId,
    required this.name,
    required this.idNumber,
    this.archiveStatus = '在库',
    this.bachelorStatus = '无需',
    this.masterStatus = '无需',
    this.doctorStatus = '无需',
    this.workMaterialStatus = '无需',
    this.partyMaterialStatus = '无需',
    this.politicalStatus = '群众',
    this.ccpMaterialStatus = '无需',
    this.hrCorrectionRemark = '',
    this.partyCorrectionRemark = '',
    this.applyPartyDate = 'NaN',
    this.activistDate = 'NaN',
    this.developmentObjectDate = 'NaN',
    this.joinPartyDate = 'NaN',
  });

  factory Student.fromJson(Map<String, dynamic> json) {
    return Student(
      id: json['id'] as int?,
      studentId: json['studentId'] as String,
      name: json['name'] as String,
      idNumber: json['idNumber'] as String,
      archiveStatus: json['archiveStatus'] as String? ?? '在库',
      bachelorStatus: json['bachelorStatus'] as String? ?? '无需',
      masterStatus: json['masterStatus'] as String? ?? '无需',
      doctorStatus: json['doctorStatus'] as String? ?? '无需',
      workMaterialStatus: json['workMaterialStatus'] as String? ?? '无需',
      partyMaterialStatus: json['partyMaterialStatus'] as String? ?? '无需',
      politicalStatus: json['politicalStatus'] as String? ?? '群众',
      ccpMaterialStatus: json['ccpMaterialStatus'] as String? ?? '无需',
      hrCorrectionRemark: json['hrCorrectionRemark'] as String? ?? '',
      partyCorrectionRemark: json['partyCorrectionRemark'] as String? ?? '',
      applyPartyDate: json['applyPartyDate'] as String? ?? 'NaN',
      activistDate: json['activistDate'] as String? ?? 'NaN',
      developmentObjectDate: json['developmentObjectDate'] as String? ?? 'NaN',
      joinPartyDate: json['joinPartyDate'] as String? ?? 'NaN',
    );
  }

  Map<String, dynamic> toJson() {
    return {
      if (id != null) 'id': id,
      'studentId': studentId,
      'name': name,
      'idNumber': idNumber,
      'archiveStatus': archiveStatus,
      'bachelorStatus': bachelorStatus,
      'masterStatus': masterStatus,
      'doctorStatus': doctorStatus,
      'workMaterialStatus': workMaterialStatus,
      'partyMaterialStatus': partyMaterialStatus,
      'politicalStatus': politicalStatus,
      'ccpMaterialStatus': ccpMaterialStatus,
      'hrCorrectionRemark': hrCorrectionRemark,
      'partyCorrectionRemark': partyCorrectionRemark,
      'applyPartyDate': applyPartyDate,
      'activistDate': activistDate,
      'developmentObjectDate': developmentObjectDate,
      'joinPartyDate': joinPartyDate,
    };
  }

  Student copyWith({
    int? id,
    String? studentId,
    String? name,
    String? idNumber,
    String? archiveStatus,
    String? bachelorStatus,
    String? masterStatus,
    String? doctorStatus,
    String? workMaterialStatus,
    String? partyMaterialStatus,
    String? politicalStatus,
    String? ccpMaterialStatus,
    String? hrCorrectionRemark,
    String? partyCorrectionRemark,
    String? applyPartyDate,
    String? activistDate,
    String? developmentObjectDate,
    String? joinPartyDate,
  }) {
    return Student(
      id: id ?? this.id,
      studentId: studentId ?? this.studentId,
      name: name ?? this.name,
      idNumber: idNumber ?? this.idNumber,
      archiveStatus: archiveStatus ?? this.archiveStatus,
      bachelorStatus: bachelorStatus ?? this.bachelorStatus,
      masterStatus: masterStatus ?? this.masterStatus,
      doctorStatus: doctorStatus ?? this.doctorStatus,
      workMaterialStatus: workMaterialStatus ?? this.workMaterialStatus,
      partyMaterialStatus: partyMaterialStatus ?? this.partyMaterialStatus,
      politicalStatus: politicalStatus ?? this.politicalStatus,
      ccpMaterialStatus: ccpMaterialStatus ?? this.ccpMaterialStatus,
      hrCorrectionRemark: hrCorrectionRemark ?? this.hrCorrectionRemark,
      partyCorrectionRemark: partyCorrectionRemark ?? this.partyCorrectionRemark,
      applyPartyDate: applyPartyDate ?? this.applyPartyDate,
      activistDate: activistDate ?? this.activistDate,
      developmentObjectDate: developmentObjectDate ?? this.developmentObjectDate,
      joinPartyDate: joinPartyDate ?? this.joinPartyDate,
    );
  }
}

