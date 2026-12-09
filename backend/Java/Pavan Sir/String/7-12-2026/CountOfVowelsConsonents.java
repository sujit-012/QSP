class CountOfVowelsConsonents 
{
	public static void main(String[] args) 
	{
		String str = "Hello World";
		int [] count = countOfVowelConso(str);
		System.out.println("Total Vowels are " + count[0]);
		System.out.println("Total Consonents are " + count[1]);
	}
	
	public static int[] countOfVowelConso(String str)
	{
		int ctOfVowel = 0;
		int ctOfConsonents = 0;
		
		for(int i = 0; i < str.length(); i++)
		{
			char ch = str.charAt(i);
			
			if(ch == 'A' || ch == 'a' || ch == 'E' || ch == 'e' ||
			   ch == 'I' || ch == 'i' || ch == 'O' || ch == 'o' ||
			   ch == 'U' || ch == 'u')
			{
				ctOfVowel++;
			}
			else if((ch >= 'A' && ch <= 'Z') || (ch >= 'a' && ch <= 'z'))
			{
				ctOfConsonents++;
			}
		}
		
		return new int[]{ctOfVowel, ctOfConsonents};
	}
}
